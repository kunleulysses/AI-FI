import { createPublicKey } from 'node:crypto';
import { readFileSync } from 'node:fs';
import type { IncomingMessage } from 'node:http';
import type { Request, RequestHandler } from 'express';
import { expressjwt } from 'express-jwt';
import jwt, { type Jwt, type JwtPayload } from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';
import { config } from '../config';

const client = jwksClient({
  jwksUri: config.jwks,
  cache: true,
  rateLimit: true,
  jwksRequestsPerMinute: 12,
  timeout: 3000,
});
function configuredKey(file?: string) {
  if (!file) return undefined;
  if (process.env.OIDC_JWKS_URI) throw new Error('Configure one verification key source');
  const pem = readFileSync(file, 'utf8');
  if (!/^-----BEGIN (RSA )?PUBLIC KEY-----/.test(pem)) throw new Error('Expected a public verification key');
  return createPublicKey(pem);
}
const key = configuredKey(config.publicKeyFile);
if (key && key.asymmetricKeyType !== 'rsa') throw new Error('Expected RSA public key');

function deny(status = 401): Error {
  return Object.assign(new Error(status === 401 ? 'Authentication required' : 'Access denied'), { status });
}

async function verificationKey(token?: Jwt) {
  if (!token || token.header.alg !== 'RS256') throw deny();
  if (key) return key;
  if (!token.header.kid) throw deny();
  try {
    return (await client.getSigningKey(token.header.kid)).getPublicKey();
  } catch {
    throw deny();
  }
}

function credential(req: IncomingMessage): string | undefined {
  const header = req.headers.authorization;
  if (header !== undefined) {
    const match = /^Bearer ([^\s,]+)$/i.exec(header);
    if (!match) throw deny();
    return match[1];
  }
  const cookie = req.headers.cookie
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(config.cookieName + '='));
  if (cookie && (req.headers.upgrade || !['GET', 'HEAD', 'OPTIONS'].includes(req.method ?? ''))) {
    if (!req.headers.origin || !config.cors.includes(req.headers.origin)) throw deny(403);
  }
  return cookie?.slice(config.cookieName.length + 1) || undefined;
}

export interface Identity {
  id: string;
  email?: string;
  roles: string[];
  projects: string[];
  projectRoles: Record<string, string[]>;
  expires: number;
}

declare module 'http' {
  interface IncomingMessage {
    principal?: Identity;
    verifiedBearer?: string;
  }
}

function safe(value: unknown): value is string {
  return typeof value === 'string' && /^[\x20-\x7E]{1,256}$/.test(value);
}
function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter(safe) : [];
}
function identity(claims?: JwtPayload): Identity {
  if (!claims || !safe(claims.sub) || !Number.isSafeInteger(claims.exp)) throw deny();
  const projectRoles = Object.create(null) as Record<string, string[]>;
  if (claims.project_roles && typeof claims.project_roles === 'object') {
    for (const [project, roles] of Object.entries(claims.project_roles)) {
      if (safe(project)) projectRoles[project] = strings(roles);
    }
  }
  return {
    id: claims.sub,
    email: safe(claims.email) ? claims.email : undefined,
    roles: [
      ...new Set([
        ...strings(claims.roles),
        ...strings(claims.realm_access?.roles),
        ...strings(claims.resource_access?.[config.audience]?.roles),
      ]),
    ],
    projects: strings(claims.projects),
    projectRoles,
    expires: claims.exp!,
  };
}

export function authenticate(required = true): RequestHandler {
  const verify = expressjwt({
    issuer: config.issuer,
    audience: config.audience,
    algorithms: ['RS256'],
    credentialsRequired: required,
    getToken: credential,
    secret: (_req, token) => verificationKey(token),
  });
  return (req: Request & { auth?: JwtPayload }, res, next) => {
    void verify(req, res, (error) => {
      if (error) return next(error);
      try {
        if (req.auth) {
          req.principal = identity(req.auth);
          req.verifiedBearer = credential(req);
        } else if (required) throw deny();
        next();
      } catch (err) {
        next(err);
      }
    });
  };
}

export async function authenticateUpgrade(req: IncomingMessage): Promise<void> {
  const origin = req.headers.origin;
  if (origin && !config.cors.includes(origin)) throw deny(403);
  const token = credential(req);
  if (!token) throw deny();
  const decoded = jwt.decode(token, { complete: true });
  const signingKey = await verificationKey(decoded ?? undefined);
  try {
    const verified = jwt.verify(token, signingKey, {
      algorithms: ['RS256'],
      issuer: config.issuer,
      audience: config.audience,
    });
    if (typeof verified === 'string') throw deny();
    req.principal = identity(verified);
    req.verifiedBearer = token;
  } catch {
    throw deny();
  }
}

export const adminOnly: RequestHandler = (req, _res, next) =>
  next(req.principal?.roles.includes('admin') ? undefined : deny(403));
export const projectAccess: RequestHandler = (req, _res, next) => {
  const id = req.params.projectId;
  const user = req.principal;
  if (
    !safe(id) ||
    !user ||
    !(user.roles.includes('admin') || user.projects.includes(id) || user.projectRoles[id]?.length)
  ) {
    return next(deny(403));
  }
  req.headers['x-project-id'] = id;
  next();
};

# Featherweight API Gateway

An API gateway built with Node.js and Express for the Featherweight Journal application. This gateway provides centralized authentication, authorization, rate limiting, request logging, and CORS policies.

## Features

### 🔐 Authentication & Authorization
- **JWT Validation**: Validates JWT tokens on every request using JWKS from Keycloak
- **User Context Injection**: Injects user-id, email, roles, and project-scope headers to downstream services
- **Role-Based Access Control (RBAC)**: Support for realm and resource-specific roles
- **Project-Level Authorization**: Fine-grained access control for project-specific resources

### 🛡️ Security
- **Helmet**: Comprehensive security headers
- **CORS**: Configurable cross-origin resource sharing
- **Forwarded identity**: Protected routes derive user context from the verified token.
- **Request Size Limits**: Prevent DoS attacks from large payloads
- **Proxy trust**: Configure the addresses of trusted reverse proxies for IP-based limits.

### 🚦 Rate Limiting
- **Dynamic Rate Limiting**: Different limits based on user roles (admin, premium, regular)
- **Redis-Backed**: Distributed rate limiting using Redis for scalability
- **Endpoint-Specific Limits**: Stricter limits for sensitive endpoints (auth, admin)
- **Progressive Delays**: Slow down middleware for gradual response delays

### 📊 Observability
- **Structured Logging**: Winston-based logging with correlation IDs
- **Request Tracking**: Comprehensive request/response logging
- **Health Checks**: Gateway and downstream service health monitoring
- **Error Tracking**: Detailed error logging and monitoring

### 🔄 Request Routing
- **Service Discovery**: Route requests to appropriate downstream services
- **Readiness**: Probe configured services in parallel with bounded timeouts.
- **WebSocket Support**: Proxy WebSocket connections to appropriate services
- **Static File Serving**: Fallback to frontend for SPA routing

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client Apps   │───▶│   API Gateway   │───▶│ Downstream      │
│                 │    │                 │    │ Services        │
│ • Frontend      │    │ • Auth          │    │ • Auth Service  │
│ • Mobile        │    │ • Rate Limiting │    │ • Journal API   │
│ • Third-party   │    │ • Logging       │    │ • WebSocket     │
└─────────────────┘    │ • Routing       │    │ • Frontend      │
                       └─────────────────┘    └─────────────────┘
                               │
                       ┌─────────────────┐
                       │     Redis       │
                       │ (Rate Limiting) │
                       └─────────────────┘
```

## Quick Start

### Prerequisites
- Node.js 18+
- Redis for distributed rate limiting (optional for single-process local runs)
- Keycloak (for JWT validation)

### Installation

1. **Clone and Install Dependencies**
```bash
cd api-gateway
npm ci
```

2. **Environment Configuration**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Development**
```bash
npm run dev
```

4. **Production Build**
```bash
npm run build
npm start
```

### Verify the rebuilt gateway

Nine empty modules in the original import were reimplemented from the published route contract. Run `npm test` to typecheck the TypeScript, build the real entry point, and exercise HTTP and WebSocket routing against loopback services. The test uses an ephemeral RSA signing key and a local JWKS endpoint. The gateway never needs a private signing key.

Use `GATEWAY_HOST=127.0.0.1` for a local-only listener. Configure `OIDC_ISSUER`, `OIDC_AUDIENCE`, and `OIDC_JWKS_URI` for your identity provider. The default discovery URL is the configured Keycloak realm's certificate endpoint. To use a fixed RSA public key instead, set `OIDC_PUBLIC_KEY_FILE` and leave `OIDC_JWKS_URI` unset. Identity URLs require HTTPS outside loopback. Requests must contain a valid RS256 access token with a subject and expiry.

Browser sessions use the configured `SESSION_COOKIE_NAME` (default `aifi_session`). For the standalone auth service use `access_token`. Set `CORS_ORIGIN` to the browser origin including the port. State-changing cookie requests and browser WebSockets require an allowed origin. For HTTP clients use an Authorization bearer token.

### Docker Deployment

1. **Build and Run with Docker Compose**
```bash
docker-compose up -d
```

2. **Scale the Gateway**
```bash
docker-compose up -d --scale api-gateway=3
```

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GATEWAY_PORT` | Port for the gateway | `4000` |
| `NODE_ENV` | Environment | `development` |
| `KEYCLOAK_SERVER_URL` | Keycloak server URL | `http://localhost:8080` |
| `KEYCLOAK_REALM` | Keycloak realm | `featherweight` |
| `AUTH_SERVICE_URL` | Auth service URL | `http://localhost:8081` |
| `JOURNAL_SERVICE_URL` | Journal service URL | `http://localhost:5000` |
| `REDIS_HOST` | Redis host for shared limit counters | Unset uses per-process memory |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` |
| `CORS_ORIGIN` | Allowed CORS origins | `http://localhost:3000,http://localhost:3001` |

### Service Routes

| Route Pattern | Destination | Authentication | Rate Limiting |
|---------------|-------------|----------------|---------------|
| `/api/auth/*` | Auth Service | Optional | Strict (10/15min) |
| `/api/journal/public/*` | Journal Service | Optional | Dynamic |
| `/api/journal/admin/*` | Journal Service | Required + Admin Role | Strict (5/15min) |
| `/api/journal/projects/:id/*` | Journal Service | Required + Project Access | Dynamic |
| `/api/journal/*` | Journal Service | Required | Dynamic |
| `/api/datasets` and descendants | Dataset service (`DATASET_SERVICE_URL`, defaults to journal); preserves path | Required | Dynamic |
| `/ws/chat` | Chat orchestrator, upstream path `/chat` | Required on upgrade | — |
| `/api/ws/*` | WebSocket Service | Required | Dynamic |
| `/api/health` | Journal health | None | Global |
| Non-API browser paths | Frontend service | None | Global |

Auth, journal, and websocket HTTP routes remove the leading `/api` when forwarding. Unregistered API paths return 404. `/ready` expects `/health` on auth, dataset, journal, and websocket, `/healthz` on chat, and `/` on the frontend. Override `WEBSOCKET_HEALTH_PATH` when the WebSocket service exposes a different health path.

## API Documentation

### Authentication Headers

The gateway injects the following headers for downstream services:

```
x-user-id: "uuid-of-authenticated-user"
x-user-email: "user@example.com"
x-user-roles: ["user", "premium"]
x-user-projects: ["project-uuid-1", "project-uuid-2"]
x-user-project-roles: ["project-1:admin", "project-2:member"]
x-project-id: "current-project-uuid" (for project-specific routes)
x-request-id: "correlation-id-for-tracing"
```

### Health Endpoints

#### Gateway Health
```bash
GET /health
```
Returns gateway status and configuration.

#### Readiness Check
```bash
GET /ready
```
Checks gateway and all downstream services health.

### Rate Limiting Headers

```
x-ratelimit-limit: 100
x-ratelimit-remaining: 85
x-ratelimit-reset: 1640995200
```

## Security Considerations

### JWT Validation
- Uses JWKS endpoint from Keycloak for key rotation
- Validates audience, issuer, and expiration
- Caches signing keys for performance

### Rate Limiting Strategy
- **Global**: 100 requests per IP per 5 min by default; applies to all HTTP clients before the route-specific limits.
- **Authenticated users**: 100 requests/15 min
- **Premium users**: 500 requests/15 min
- **Admins**: Exempt from the per-user quota; still subject to global and admin-route limits.
- **Auth endpoints**: 10 requests/15 min
- **Admin endpoints**: 5 requests/15 min

### CORS Policy
- Configurable allowed origins
- Credentials support for authenticated requests
- Pre-flight request handling

## Monitoring & Logging

The structured request log records the HTTP method, status, duration and correlation ID. Responses include `x-request-id`. Authentication headers, cookies, request bodies, email addresses and query strings are excluded from these records.

## Development

### Project Structure
```
src/
├── config/           # Configuration management
├── middleware/       # Express middleware
│   ├── auth.ts      # Authentication & authorization
│   ├── rateLimiter.ts # Rate limiting logic
│   ├── requestLogger.ts # Request logging
│   ├── cors.ts      # CORS configuration
│   ├── security.ts  # Security middleware
│   └── proxy.ts     # Service routing & proxying
├── utils/           # Utility functions
│   └── logger.ts    # Winston logger setup
└── index.ts         # Main application entry point
```

### Testing

```bash
# Run tests
npm test

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix
```

### Contributing

1. Follow TypeScript best practices
2. Add comprehensive logging for new features
3. Update documentation for configuration changes
4. Include health checks for new dependencies

## Deployment

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure and verify the token issuer, audience, and public verification key source
- [ ] Set up Redis cluster for high availability
- [ ] Configure proper CORS origins
- [ ] Set up log aggregation (ELK, Splunk, etc.)
- [ ] Configure monitoring and alerting
- [ ] Set up load balancer with health checks
- [ ] Enable HTTPS termination
- [ ] Configure firewall rules

### Docker Production

```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  api-gateway:
    image: featherweight/api-gateway:latest
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
    environment:
      - NODE_ENV=production
    # ... other configuration
```

### Kubernetes Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-gateway
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-gateway
  template:
    metadata:
      labels:
        app: api-gateway
    spec:
      containers:
      - name: api-gateway
        image: featherweight/api-gateway:latest
        ports:
        - containerPort: 4000
        env:
        - name: NODE_ENV
          value: "production"
        - name: REDIS_HOST
          value: "redis-service"
        livenessProbe:
          httpGet:
            path: /health
            port: 4000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 4000
          initialDelaySeconds: 5
          periodSeconds: 5
```

## Troubleshooting

### Common Issues

1. **JWT Validation Failures**
   - Check Keycloak server URL and realm configuration
   - Verify JWKS endpoint accessibility
   - Check token audience and issuer claims

2. **Rate Limiting Issues**
   - Verify Redis connectivity
   - Check rate limit configuration
   - Review user role assignments

3. **CORS Errors**
   - Verify allowed origins configuration
   - Check pre-flight request handling
   - Review credentials settings

4. **Service Routing Issues**
   - Check downstream service URLs
   - Verify service health endpoints
   - Review proxy configuration

### Debug Mode

Set `LOG_LEVEL=debug` for detailed request/response logging:

```bash
LOG_LEVEL=debug npm run dev
```

## License

MIT License - see LICENSE file for details.

import type { Express } from 'express';
import swaggerUi from 'swagger-ui-express';

const document = {
  openapi: '3.0.3',
  info: { title: 'Featherweight Gateway', version: '1.0.0' },
  components: { securitySchemes: { bearer: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  paths: {
    '/health': { get: { summary: 'Gateway liveness', responses: { 200: { description: 'Listening' } } } },
    '/ready': {
      get: {
        summary: 'Downstream readiness',
        responses: { 200: { description: 'Ready' }, 503: { description: 'Service unavailable' } },
      },
    },
    '/api/health': { get: { summary: 'Journal health', responses: { 200: { description: 'Healthy' } } } },
  },
};
export function setupSwagger(app: Express) {
  app.get('/api/docs/openapi.json', (_req, res) => res.json(document));
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(document));
}

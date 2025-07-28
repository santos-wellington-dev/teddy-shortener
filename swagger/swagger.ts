import swaggerAutogen from 'swagger-autogen';
import 'dotenv/config';
import { environment } from '../src/shared/container/providers/environment/env';
const outputFile = './swagger/swagger_output.json';
const endpointsFiles = ['src/shared/infra/http/app.ts'];

const doc = {
  info: {
    version: '1.0.0',
    title: 'API',
    description: 'Documentação referente aos endpoints do sistema ...',
  },
  servers: [
    {
      url: `${environment.SERVER_HOST}:${environment.SERVER_PORT}`,
    },
  ],
  schemes: ['http', 'https'],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Digite Bearer + espaço + token JWT',
      },
    },
  },
  tags: [
    {
      name: 'Authentication',
      description: 'Relaciona os endpoints referentes a autenticação',
    },
    {
      name: 'Users',
      description: 'Relaciona os endpoints referentes ao usuário',
    },
  ],
};

swaggerAutogen({ openapi: '3.0.0', language: 'pt-BR' })(
  outputFile,
  endpointsFiles,
  doc,
);

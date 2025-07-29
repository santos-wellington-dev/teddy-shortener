import ElasticApmNode from 'elastic-apm-node';

import { environment } from '../environment/env';
import { logger } from '../logger';

const allowedEnvironments = ['development', 'homolog', 'production'];

export const initializeAPM = (): void => {
  try {
    if (
      environment.NODE_ENV &&
      allowedEnvironments.includes(environment.NODE_ENV)
    ) {
      ElasticApmNode.start({
        serviceName: environment.SERVICE_NAME,
        serverUrl: environment.APM_SERVICE_URL,
        secretToken: environment.APM_ELASTIC_TOKEN,
        environment: environment.APM_SERVICE_ENVIRONMENT,
        verifyServerCert: environment.APM_SERVICE_VERIFY_SERVER === 'true',
        serverCaCertFile:
          environment.APM_SERVICE_SERVER_CA_CERT_FILE === 'false'
            ? ''
            : environment.APM_SERVICE_SERVER_CA_CERT_FILE,
        active: environment.APM_ACTIVE === 'true',
      });
      logger.info('APM iniciado com sucesso');
    }
  } catch (error) {
    logger.error(`Falha ao iniciar Elastic APM: ${error}`);
  }
};

export const apm = ElasticApmNode;

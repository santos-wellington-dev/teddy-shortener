import ElasticApmNode from 'elastic-apm-node';

import { environment } from '../environment/env';
import { logger } from '../logger';

const allowedEnvironments = ['development', 'homolog', 'production'];

export const initializeAPM = (): void => {
  try {
    if (
      environment.NODE_ENV &&
      allowedEnvironments.includes(environment.NODE_ENV) &&
      environment.APM_ACTIVE === true
    ) {
      ElasticApmNode.start({
        serviceName: environment.SERVICE_NAME,
        serverUrl: environment.APM_SERVICE_URL,
        secretToken: environment.APM_ELASTIC_TOKEN,
        environment: environment.APM_SERVICE_ENVIRONMENT,
        verifyServerCert: environment.APM_SERVICE_VERIFY_SERVER,
        active: environment.APM_ACTIVE,
      });
      logger.info('APM iniciado com sucesso');
    } else {
      logger.info('APM não iniciado - APM_ACTIVE está desabilitado');
    }
  } catch (error) {
    logger.error(`Falha ao iniciar Elastic APM: ${error}`);
  }
};

export const apm = ElasticApmNode;

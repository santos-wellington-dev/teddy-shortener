import winston from 'winston';
import { ElasticsearchTransport } from 'winston-elasticsearch';

import { formatDate } from '../../../util/Date';
import { DATES, TIMEZONES } from '../../../constants/dates';
import { environment } from '../environment/env';

const date = formatDate(
  new Date(),
  DATES.DATE_TIME_BR,
  TIMEZONES.AMERICA_SAO_PAULO,
);

const logFormat = winston.format.printf((info) => {
  return `${date}-${info.level}: ${JSON.stringify(info.message, null, 4)}`;
});

const esTransportOpts = {
  level: 'info',
  clientOpts: {
    node:
      environment.NODE_ENV === 'development' && process.env.DB_HOST === 'db'
        ? 'http://elasticsearch:9200'
        : 'http://localhost:9200',
  },
  indexPrefix: 'winston-logs',
  ensureMappingTemplate: true,
  mappingTemplate: {
    index_patterns: ['winston-logs-*'],
    settings: {
      number_of_shards: 1,
      number_of_replicas: 0,
    },
    mappings: {
      properties: {
        '@timestamp': { type: 'date' },
        message: { type: 'text' },
        severity: { type: 'keyword' },
        fields: { type: 'object' },
      },
    },
  },
};

const esTransport = new ElasticsearchTransport(esTransportOpts);

const transports: winston.transport[] = [
  new winston.transports.Console({
    format: winston.format.combine(winston.format.colorize(), logFormat),
  }),
];

// if (process.env.NODE_ENV !== 'development') {
// }
transports.push(esTransport);
export const logger = winston.createLogger({
  transports,
});

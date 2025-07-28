import 'dotenv-safe/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';

import { logger } from '../../container/providers/logger';
import { environment } from '../../container/providers/environment/env';

const jsEnvs = ['homolog', 'production'];
const prefixFolder = jsEnvs.includes(environment.NODE_ENV) ? 'build' : 'src';

const entitiesFolder = `${prefixFolder}/**/entities/**/*{.ts,.js}`;
const migrationsFolder = `${prefixFolder}/shared/infra/typeorm/migrations/**/*{.ts,.js}`;
const seedsFolder = `${prefixFolder}/shared/infra/typeorm/seeds/**/*{.ts,.js}`;

export const options: DataSourceOptions & SeederOptions = {
  type: 'postgres',
  host: environment.DB_HOST,
  port: environment.DB_PORT ? +environment.DB_PORT : 5432,
  username: environment.DB_USER,
  password: environment.DB_PASS,
  database: environment.DB_NAME,
  logging: false,
  entities: [entitiesFolder],
  migrations: [migrationsFolder],
  seeds: [seedsFolder],
  ssl: { rejectUnauthorized: false },
};

export const AppDataSource = new DataSource(options);

AppDataSource.initialize()
  .then(() => logger.info('🚀 Database Connected!'))
  .catch((err) => {
    console.error('⛔ Erro ao conectar no Banco de Dados', err);
  });

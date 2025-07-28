import { container } from 'tsyringe';

import { IUserRepository } from '../../modules/users/repositories/IUserRepository';
import { UserRepository } from '../../modules/users/infra/typeorm/repositories/UserRepository';
import { IShortUrlRepository } from '../../modules/users/repositories/IShortUrlRepository';
import { IUrlAccessLogRepository } from '../../modules/users/repositories/IUrlAccessLogRepository';
import { UrlAccessLogRepository } from '../../modules/users/infra/typeorm/repositories/UrlAccessLogRepository';
import { ShortUrlRepository } from '../../modules/users/infra/typeorm/repositories/ShortUrlRepository';

container.register<IUserRepository>('UserRepository', UserRepository);
container.register<IShortUrlRepository>(
  'ShortUrlRepository',
  ShortUrlRepository,
);
container.register<IUrlAccessLogRepository>(
  'UrlAccessLogRepository',
  UrlAccessLogRepository,
);

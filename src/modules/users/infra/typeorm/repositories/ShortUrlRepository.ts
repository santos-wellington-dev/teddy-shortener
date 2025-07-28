import { injectable } from 'tsyringe';

import {
  IShortUrlRepository,
  ShortUrlSaveInput,
  ShortUrlUpdateInput,
  GetAllByUser,
  ShortUrlWithAccessCount,
} from '../../../repositories/IShortUrlRepository';
import { ShortUrl } from '../entities/ShortUrl';

import { AppDataSource } from '@/shared/infra/typeorm';
import { AbstractTransactionRepository } from '@/shared/container/providers/transaction-manager/AbstractTransactionRepository';
import { TransactionManager } from '@/shared/container/providers/transaction-manager/TransactionManager';

@injectable()
export class ShortUrlRepository
  extends AbstractTransactionRepository<ShortUrl>
  implements IShortUrlRepository
{
  constructor(protected transaction: TransactionManager) {
    super(transaction, ShortUrl);
  }

  private readonly shortUrlRepository = AppDataSource.getRepository(ShortUrl);

  async create(data: ShortUrlSaveInput) {
    const shortUrl = this.shortUrlRepository.create(data);
    return this.shortUrlRepository.save(shortUrl);
  }

  async getByShortCode(code: string) {
    return await this.shortUrlRepository.findOneBy({ code });
  }

  async getByOriginalUrl(originalUrl: string) {
    return await this.shortUrlRepository.findOne({
      select: {
        id: true,
        originalUrl: true,
        user: {
          id: true,
        },
      },
      where: { originalUrl },
      relations: {
        user: true,
      },
    });
  }

  async getById(id: string) {
    return await this.shortUrlRepository.findOne({
      select: {
        id: true,
        code: true,
        originalUrl: true,
        shortUrl: true,
        createdAt: true,
        updatedAt: true,
        user: {
          id: true,
          name: true,
          email: true,
        },
        urlAccessLogs: {
          id: true,
          accessedAt: true,
          ipAddress: true,
          clientAgent: true,
        },
      },
      relations: {
        user: true,
        urlAccessLogs: true,
      },
      where: { id },
    });
  }

  async update(data: ShortUrlUpdateInput) {
    await this.shortUrlRepository.update(
      { id: data.id },
      { originalUrl: data.originalUrl },
    );
  }

  async delete(shortUrl: ShortUrl) {
    await this.shortUrlRepository.softRemove(shortUrl);
  }

  async getAllByUser(data: GetAllByUser & { userId: string }) {
    const { filter, page, size, userId } = data;
    const offset = (Number(page) - 1) * size;

    const queryBuilder = this.shortUrlRepository
      .createQueryBuilder('shortUrl')
      .select([
        'shortUrl.id AS "id"',
        'shortUrl.code AS "code"',
        'shortUrl.originalUrl AS "originalUrl"',
        'shortUrl.shortUrl AS "shortUrl"',
        'shortUrl.createdAt AS "createdAt"',
        'shortUrl.updatedAt AS "updatedAt"',
        'user.id AS "userId"',
        'user.name AS "userName"',
        'user.email AS "userEmail"',
        'COUNT(urlAccessLogs.id)::integer AS "accessCount"',
      ])
      .innerJoin('shortUrl.user', 'user')
      .leftJoin('shortUrl.urlAccessLogs', 'urlAccessLogs')
      .where('user.id = :userId', { userId });

    if (filter?.code) {
      queryBuilder.andWhere('shortUrl.code ILIKE :code', {
        code: `%${filter.code}%`,
      });
    }

    if (filter?.originalUrl) {
      queryBuilder.andWhere('shortUrl.originalUrl ILIKE :originalUrl', {
        originalUrl: `%${filter.originalUrl}%`,
      });
    }

    if (filter?.shortUrl) {
      queryBuilder.andWhere('shortUrl.shortUrl ILIKE :shortUrl', {
        shortUrl: `%${filter.shortUrl}%`,
      });
    }

    const [countResult, result] = await Promise.all([
      queryBuilder
        .clone()
        .select('COUNT(1)::integer AS count')
        .getRawOne<{ count: number }>(),
      queryBuilder
        .groupBy('shortUrl.id')
        .addGroupBy('user.id')
        .orderBy('shortUrl.createdAt', 'DESC')
        .offset(offset)
        .limit(size)
        .getRawMany<ShortUrlWithAccessCount>(),
    ]);

    const totalItems = countResult?.count || 0;
    const totalPages = Math.ceil(totalItems / size);

    return {
      currentPage: page,
      totalItems,
      totalPages,
      content: result,
    };
  }
}

import { injectable } from 'tsyringe';

import {
  IUrlAccessLogRepository,
  UrlAccessLogSaveInput,
} from '../../../repositories/IUrlAccessLogRepository';
import { UrlAccessLog } from '../entities/UrlAccessLog';

import { AppDataSource } from '@/shared/infra/typeorm';
import { AbstractTransactionRepository } from '@/shared/container/providers/transaction-manager/AbstractTransactionRepository';
import { TransactionManager } from '@/shared/container/providers/transaction-manager/TransactionManager';

@injectable()
export class UrlAccessLogRepository
  extends AbstractTransactionRepository<UrlAccessLog>
  implements IUrlAccessLogRepository
{
  constructor(protected transaction: TransactionManager) {
    super(transaction, UrlAccessLog);
  }

  private readonly urlAccessLogRepository =
    AppDataSource.getRepository(UrlAccessLog);

  async create(data: UrlAccessLogSaveInput) {
    const urlAccessLog = this.urlAccessLogRepository.create(data);
    return await this.urlAccessLogRepository.save(urlAccessLog);
  }
}

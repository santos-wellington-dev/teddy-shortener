import { injectable } from 'tsyringe';

import { User } from '../entities/User';
import type {
  GetAllUser,
  IUserRepository,
  UserSaveInput,
  UserUpdateInput,
  UserUpdatePasswordInput,
} from '../../../repositories/IUserRepository';

import { AppDataSource } from '@/shared/infra/typeorm';
import { hashPassword } from '@/shared/util/Password';
import { AbstractTransactionRepository } from '@/shared/container/providers/transaction-manager/AbstractTransactionRepository';
import { TransactionManager } from '@/shared/container/providers/transaction-manager/TransactionManager';
import { ILike, Not } from 'typeorm';

@injectable()
export class UserRepository
  extends AbstractTransactionRepository<User>
  implements IUserRepository
{
  constructor(protected transaction: TransactionManager) {
    super(transaction, User);
  }

  private readonly userRepository = AppDataSource.getRepository(User);

  async create(data: UserSaveInput) {
    const user = this.userRepository.create({
      ...data,
      password: hashPassword(data.password),
    });
    return await this.userRepository.save(user);
  }

  async getById(id: string) {
    return await this.userRepository.findOne({
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        createdAt: true,
        updatedAt: true,
      },
      where: { id },
    });
  }

  async getByEmail(email: string) {
    return await this.userRepository.findOne({ where: { email } });
  }

  async getByEmailAndNotId(email: string, id: string) {
    return await this.userRepository.findOne({
      select: {
        id: true,
      },
      where: {
        email,
        id: Not(id),
      },
    });
  }

  async getByEmailWithPassword(email: string) {
    return await this.userRepository.findOne({
      select: {
        id: true,
        email: true,
        name: true,
        password: true,
      },
      where: { email },
    });
  }

  async updatePassword({ id, password }: UserUpdatePasswordInput) {
    await this.userRepository.update(
      { id },
      {
        password: hashPassword(password),
      },
    );
  }

  async getAll(data: GetAllUser) {
    const { filter, page, size } = data;
    const offset = (Number(page) - 1) * size;

    const name = filter?.name ? ILike(`%${filter.name}%`) : undefined;
    const email = filter?.email ? ILike(`%${filter.email}%`) : undefined;

    const [result, count] = await this.userRepository.findAndCount({
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
      where: {
        name,
        email,
      },
      take: size,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    const totalPages = Math.ceil(count / size);

    return {
      currentPage: page,
      totalItems: count,
      totalPages: totalPages,
      content: result,
    };
  }

  async delete(id: string) {
    await this.userRepository.softDelete(id);
  }

  async update(data: UserUpdateInput) {
    return await this.userRepository.save(data);
  }
}

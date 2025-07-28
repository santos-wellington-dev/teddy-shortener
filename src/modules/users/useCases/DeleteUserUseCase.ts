import { container, inject, injectable } from 'tsyringe';

import { IUserRepository } from '../repositories/IUserRepository';

import { GetUserByIdUseCase } from './GetUserByIdUseCase';

@injectable()
export class DeleteUserUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string) {
    const getUserByIdUseCase = container.resolve(GetUserByIdUseCase);
    await getUserByIdUseCase.execute(id);
    await this.userRepository.delete(id);
  }
}

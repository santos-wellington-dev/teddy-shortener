import { container, inject, injectable } from 'tsyringe';

import { IUserRepository } from '../repositories/IUserRepository';
import { UpdateUser } from '../dtos/UpdateUserDTO';

import { GetUserByIdUseCase } from './GetUserByIdUseCase';

@injectable()
export class UpdateUserUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(data: UpdateUser) {
    const getUserByIdUseCase = container.resolve(GetUserByIdUseCase);
    await getUserByIdUseCase.execute(data.id);
    await this.userRepository.getByEmailAndNotId(data.email, data.id);

    return await this.userRepository.update(data);
  }
}

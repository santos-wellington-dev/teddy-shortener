import { inject, injectable } from 'tsyringe';

import { IUserRepository } from '../repositories/IUserRepository';
import { GetAllUser } from '../dtos/GetAllUserDTO';

@injectable()
export class GetAllUserUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(data: GetAllUser) {
    return await this.userRepository.getAll(data);
  }
}

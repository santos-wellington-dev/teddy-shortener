import { inject, injectable } from 'tsyringe';

import { IUserRepository } from '../repositories/IUserRepository';
import NotFound from '../../../shared/errors/notFound';
import { omit } from '../../../shared/util/Omit';

@injectable()
export class GetUserByIdUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string) {
    const user = await this.userRepository.getById(id);

    if (!user) {
      throw new NotFound('Usuário não encontrado');
    }

    return omit(user, ['password']);
  }
}

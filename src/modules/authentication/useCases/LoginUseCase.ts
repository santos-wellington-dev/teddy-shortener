import { inject, injectable } from 'tsyringe';

import type { LoginData } from '../dtos/LoginDTO';

import { createToken } from './manageToken';

import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import BadRequest from '@/shared/errors/badRequest';
import { comparePassword } from '@/shared/util/Password';

@injectable()
export class LoginUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute({ email, password }: LoginData) {
    const user = await this.userRepository.getByEmailWithPassword(email);

    if (!user) {
      throw new BadRequest('E-mail ou senha incorretos');
    }

    const passwordMatch = await comparePassword(password, user.password);
    if (!passwordMatch) {
      throw new BadRequest('E-mail ou senha incorretos');
    }

    const token = createToken({
      email: user.email,
      name: user.name,
      sub: user.id,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}

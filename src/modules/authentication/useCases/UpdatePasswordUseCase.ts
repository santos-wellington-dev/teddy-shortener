import { inject, injectable } from 'tsyringe';

import { UpdatePassword } from '../dtos/UpdatePasswordDTO';

import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { comparePassword } from '@/shared/util/Password';
import BadRequest from '@/shared/errors/badRequest';

@injectable()
export class UpdatePasswordUseCase {
  constructor(
    @inject('UserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute({ password, userId, oldPassword }: UpdatePassword) {
    await this.validatePassword({ password, userId, oldPassword });
    await this.userRepository.updatePassword({
      id: userId,
      password,
    });

    return { mensagem: 'Senha atualizada com sucesso!' };
  }

  async validatePassword({
    userId,
    oldPassword,
    password,
  }: Omit<UpdatePassword, 'confirmPassword'>) {
    const user = await this.userRepository.getById(userId);

    if (!user) {
      throw new BadRequest('Usuário inválido');
    }

    const checkCurrentPasswordIsValid = await comparePassword(
      oldPassword,
      user.password,
    );

    if (!checkCurrentPasswordIsValid) {
      throw new BadRequest('A senha atual é inválida');
    }

    if (password === oldPassword) {
      throw new BadRequest('A nova senha deve ser diferente da senha atual');
    }
  }
}

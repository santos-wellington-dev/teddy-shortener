import { Request, Response } from 'express';
import { container } from 'tsyringe';

import { LoginUseCase } from '../../../useCases/LoginUseCase';
import { UpdatePasswordUseCase } from '../../../useCases/UpdatePasswordUseCase';
import { LoginDTO } from '../../../dtos/LoginDTO';

import { UpdatePasswordDTO } from '@/modules/authentication/dtos/UpdatePasswordDTO';

export class AuthenticationController {
  async login(request: Request, response: Response) {
    const { password, email } = new LoginDTO(request.body).getAll();

    const loginUseCase = container.resolve(LoginUseCase);

    const token = await loginUseCase.execute({
      password,
      email,
    });

    return response.json(token);
  }

  async updatePassword(request: Request, response: Response) {
    const requestValidated = new UpdatePasswordDTO({
      ...request.body,
      ...response.locals,
    });

    const resetPasswordUseCase = container.resolve(UpdatePasswordUseCase);

    const mensagem = await resetPasswordUseCase.execute(
      requestValidated.getAll(),
    );

    return response.json(mensagem);
  }
}

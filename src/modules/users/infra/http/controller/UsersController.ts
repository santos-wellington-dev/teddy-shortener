import { Request, Response } from 'express';

import { CreateUserUseCase } from '../../../useCases/CreateUserUseCase';
import { CreateUserDTO } from '../../../dtos/CreateUserDTO';

import { container } from '@/shared/container/providers/transaction-manager/ContainerResolveTransaction';
import { GetUserByIdDTO } from '../../../dtos/GetUserByIdDTO';
import { GetUserByIdUseCase } from '../../../useCases/GetUserByIdUseCase';
import { GetAllUserDTO } from '../../../dtos/GetAllUserDTO';
import { GetAllUserUseCase } from '../../../useCases/GetAllUserUseCase';
import { UpdateUserDTO } from '../../../dtos/UpdateUserDTO';
import { UpdateUserUseCase } from '../../../useCases/UpdateUserUseCase';
import { DeleteUserUseCase } from '../../../useCases/DeleteUserUseCase';

export class UsersController {
  async create(request: Request, response: Response) {
    const requestValidated = new CreateUserDTO(request.body);

    const createUserUseCase = container.resolve(CreateUserUseCase);

    const createdUser = await createUserUseCase.execute(
      requestValidated.getAll(),
    );

    return response.status(201).json(createdUser);
  }

  async getUserById(request: Request, response: Response) {
    const id = new GetUserByIdDTO(request.params).get('id');

    const getUserByIdUseCase = container.resolve(GetUserByIdUseCase);

    const user = await getUserByIdUseCase.execute(id);

    return response.status(200).json(user);
  }

  async getAllUser(request: Request, response: Response) {
    const requestValidated = new GetAllUserDTO(request.query);

    const getAllUserUseCase = container.resolve(GetAllUserUseCase);

    const users = await getAllUserUseCase.execute(requestValidated.getAll());

    return response.status(200).json(users);
  }

  async update(request: Request, response: Response) {
    const requestValidated = new UpdateUserDTO({
      ...request.body,
      ...request.params,
    });

    const updateUserUseCase = container.resolve(UpdateUserUseCase);

    const updatedUser = await updateUserUseCase.execute(
      requestValidated.getAll(),
    );

    return response.status(200).json(updatedUser);
  }

  async delete(request: Request, response: Response) {
    const id = new GetUserByIdDTO(request.params).get('id');

    const deleteUserUseCase = container.resolve(DeleteUserUseCase);

    await deleteUserUseCase.execute(id);

    return response
      .status(200)
      .json({ message: 'Usuário deletado com sucesso' });
  }
}

import { Request, Response } from 'express';

import { CreateShortUrlUseCase } from '../../../useCases/CreateShortUrlUseCase';
import { CreateShortUrlDTO } from '../../../dtos/CreateShortUrlDTO';
import { GetAllShortUrlsByUserUseCase } from '../../../useCases/GetAllShortUrlsByUserUseCase';
import { GetAllShortUrlsByUserDTO } from '../../../dtos/GetAllShortUrlsByUserDTO';
import { UpdateShortUrlUseCase } from '../../../useCases/UpdateShortUrlUseCase';
import { UpdateShortUrlDTO } from '../../../dtos/UpdateShortUrlDTO';
import { DeleteShortUrlUseCase } from '../../../useCases/DeleteShortUrlUseCase';
import { DeleteShortUrlDTO } from '../../../dtos/DeleteShortUrlDTO';
import { RegisterUrlAccessDTO } from '../../../dtos/RegisterUrlAccessDTO';
import { RegisterUrlAccessUseCase } from '../../../useCases/RegisterUrlAccessUseCase';

import { container } from '@/shared/container/providers/transaction-manager/ContainerResolveTransaction';

export class ShortUrlController {
  async create(request: Request, response: Response) {
    const requestValidated = new CreateShortUrlDTO({
      ...request.body,
      ...response.locals,
    });

    const createShortUrlUseCase = container.resolve(CreateShortUrlUseCase);

    const createdShortUrl = await createShortUrlUseCase.execute(
      requestValidated.getAll(),
    );

    return response.status(201).json(createdShortUrl);
  }

  async getAllByUser(request: Request, response: Response) {
    const requestValidated = new GetAllShortUrlsByUserDTO({
      ...request.query,
      ...response.locals,
    });

    const getAllShortUrlsByUserUseCase = container.resolve(
      GetAllShortUrlsByUserUseCase,
    );

    const shortUrls = await getAllShortUrlsByUserUseCase.execute({
      ...requestValidated.getAll(),
    });

    return response.status(200).json(shortUrls);
  }

  async update(request: Request, response: Response) {
    const requestValidated = new UpdateShortUrlDTO({
      ...request.body,
      ...request.params,
      ...response.locals,
    });

    const updateShortUrlUseCase = container.resolve(UpdateShortUrlUseCase);

    const updatedShortUrl = await updateShortUrlUseCase.execute(
      requestValidated.getAll(),
    );

    return response.status(200).json(updatedShortUrl);
  }

  async delete(request: Request, response: Response) {
    const requestValidated = new DeleteShortUrlDTO({
      ...request.params,
      ...response.locals,
    });

    const deleteShortUrlUseCase = container.resolve(DeleteShortUrlUseCase);

    await deleteShortUrlUseCase.execute(requestValidated.getAll());

    return response.status(200).json({
      message: 'URL encurtada deletada com sucesso',
    });
  }

  async redirect(request: Request, response: Response) {
    const requestValidated = new RegisterUrlAccessDTO({
      code: request.params.code,
      ipAddress: request.ip || request.socket.remoteAddress || 'unknown',
      clientAgent: request.headers['user-agent'] || 'unknown',
    });
    const registerUrlAccessUseCase = container.resolve(
      RegisterUrlAccessUseCase,
    );

    const result = await registerUrlAccessUseCase.execute(
      requestValidated.getAll(),
    );

    return response.redirect(301, result.originalUrl);
  }
}

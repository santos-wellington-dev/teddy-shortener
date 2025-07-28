import { inject, injectable } from 'tsyringe';

import { IShortUrlRepository } from '../repositories/IShortUrlRepository';
import { UpdateShortUrl } from '../dtos/UpdateShortUrlDTO';
import Conflict from '../../../shared/errors/conflict';
import Forbidden from '../../../shared/errors/forbidden';
import NotFound from '../../../shared/errors/notFound';

@injectable()
export class UpdateShortUrlUseCase {
  constructor(
    @inject('ShortUrlRepository')
    private readonly shortUrlRepository: IShortUrlRepository,
  ) {}

  async execute(data: UpdateShortUrl) {
    const shortUrl = await this.shortUrlRepository.getById(data.id);

    if (!shortUrl) {
      throw new NotFound('URL encurtada não encontrada');
    }

    const existingOriginalUrl = await this.shortUrlRepository.getByOriginalUrl(
      data.originalUrl,
    );

    if (
      existingOriginalUrl &&
      data.userId === existingOriginalUrl.user?.id &&
      data.id !== existingOriginalUrl.id
    ) {
      throw new Conflict('Você já possui uma URL encurtada para esse endereço');
    }

    if (shortUrl.user.id !== data.userId) {
      throw new Forbidden('Você não tem permissão para editar esta URL');
    }

    await this.shortUrlRepository.update({
      id: data.id,
      originalUrl: data.originalUrl,
    });

    return {
      id: data.id,
      code: shortUrl.code,
      originalUrl: data.originalUrl,
      shortUrl: shortUrl.shortUrl,
    };
  }
}

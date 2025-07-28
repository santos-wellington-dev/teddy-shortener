import { inject, injectable } from 'tsyringe';

import { IShortUrlRepository } from '../repositories/IShortUrlRepository';
import { DeleteShortUrl } from '../dtos/DeleteShortUrlDTO';
import NotFound from '../../../shared/errors/notFound';
import Forbidden from '../../../shared/errors/forbidden';

@injectable()
export class DeleteShortUrlUseCase {
  constructor(
    @inject('ShortUrlRepository')
    private readonly shortUrlRepository: IShortUrlRepository,
  ) {}

  async execute(data: DeleteShortUrl) {
    const shortUrl = await this.shortUrlRepository.getById(data.id);

    if (!shortUrl) {
      throw new NotFound('URL encurtada não encontrada');
    }

    if (shortUrl.user.id !== data.userId) {
      throw new Forbidden('Você não tem permissão para deletar esta URL');
    }

    await this.shortUrlRepository.delete(shortUrl);
  }
}

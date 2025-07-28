import { inject, injectable } from 'tsyringe';

import { IShortUrlRepository } from '../repositories/IShortUrlRepository';
import { IUrlAccessLogRepository } from '../repositories/IUrlAccessLogRepository';
import { RegisterUrlAccess } from '../dtos/RegisterUrlAccessDTO';
import NotFound from '../../../shared/errors/notFound';

@injectable()
export class RegisterUrlAccessUseCase {
  constructor(
    @inject('ShortUrlRepository')
    private readonly shortUrlRepository: IShortUrlRepository,
    @inject('UrlAccessLogRepository')
    private readonly urlAccessLogRepository: IUrlAccessLogRepository,
  ) {}

  async execute(data: RegisterUrlAccess) {
    const shortUrl = await this.shortUrlRepository.getByShortCode(data.code);

    if (!shortUrl) {
      throw new NotFound('URL encurtada não encontrada');
    }

    await this.urlAccessLogRepository.create({
      ...data,
      accessedAt: new Date(),
      shortUrl: {
        id: shortUrl.id,
      },
    });

    return {
      originalUrl: shortUrl.originalUrl,
    };
  }
}

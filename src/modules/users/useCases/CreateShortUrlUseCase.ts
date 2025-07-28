import { inject, injectable } from 'tsyringe';

import { generateShortCode } from '../../../shared/util/GenerateShortCode';
import { IShortUrlRepository } from '../repositories/IShortUrlRepository';
import { CreateShortUrl } from '../dtos/CreateShortUrlDTO';
import { environment } from '../../../shared/container/providers/environment/env';

@injectable()
export class CreateShortUrlUseCase {
  constructor(
    @inject('ShortUrlRepository')
    private readonly shortUrlRepository: IShortUrlRepository,
  ) {}

  async execute({ originalUrl, userId }: CreateShortUrl) {
    const existingShortUrl =
      await this.shortUrlRepository.getByOriginalUrl(originalUrl);

    if (existingShortUrl && userId && existingShortUrl.user?.id === userId) {
      return {
        shortUrl: existingShortUrl.shortUrl,
        shortCode: existingShortUrl.code,
        originalUrl: existingShortUrl.originalUrl,
      };
    }

    const shortCode = await this.generateUniqueShortCode();

    const createdShortUrl = await this.shortUrlRepository.create({
      code: shortCode,
      originalUrl,
      shortUrl: `${environment.SERVER_HOST}/${shortCode}`,
      user: {
        id: userId,
      },
    });

    return {
      shortUrl: createdShortUrl.shortUrl,
      shortCode: createdShortUrl.code,
      originalUrl: createdShortUrl.originalUrl,
    };
  }

  private async generateUniqueShortCode() {
    while (true) {
      const shortCode = generateShortCode();
      const exists = await this.shortUrlRepository.getByShortCode(shortCode);

      if (!exists) {
        return shortCode;
      }
    }
  }
}

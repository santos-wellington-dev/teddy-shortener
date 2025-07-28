import { inject, injectable } from 'tsyringe';

import { IShortUrlRepository } from '../repositories/IShortUrlRepository';
import { GetAllShortUrlsByUser } from '../dtos/GetAllShortUrlsByUserDTO';

@injectable()
export class GetAllShortUrlsByUserUseCase {
  constructor(
    @inject('ShortUrlRepository')
    private readonly shortUrlRepository: IShortUrlRepository,
  ) {}

  async execute(data: GetAllShortUrlsByUser & { userId: string }) {
    return await this.shortUrlRepository.getAllByUser({
      page: data.page,
      size: data.size,
      filter: data.filter,
      userId: data.userId,
    });
  }
}

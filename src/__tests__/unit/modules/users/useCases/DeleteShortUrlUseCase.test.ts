import { DeleteShortUrlUseCase } from '@/modules/users/useCases/DeleteShortUrlUseCase';
import { IShortUrlRepository } from '@/modules/users/repositories/IShortUrlRepository';
import { DeleteShortUrl } from '@/modules/users/dtos/DeleteShortUrlDTO';
import { ShortUrl } from '@/modules/users/infra/typeorm/entities/ShortUrl';
import { User } from '@/modules/users/infra/typeorm/entities/User';

const mockShortUrlRepository = {
  create: jest.fn(),
  getByShortCode: jest.fn(),
  getByOriginalUrl: jest.fn(),
  getById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  getAllByUser: jest.fn(),
};

describe('DeleteShortUrlUseCase', () => {
  const deleteShortUrlUseCase = new DeleteShortUrlUseCase(
    mockShortUrlRepository,
  );
  const shortUrlRepository =
    mockShortUrlRepository as jest.Mocked<IShortUrlRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should delete short URL successfully', async () => {
    const data: DeleteShortUrl = {
      id: '1',
      userId: '1',
    };

    const existingShortUrl: ShortUrl = {
      id: '1',
      code: 'abc123',
      originalUrl: 'https://www.example.com/url',
      shortUrl: 'http://localhost:3000/abc123',
      user: { id: '1' } as User,
      urlAccessLogs: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    shortUrlRepository.getById.mockResolvedValue(existingShortUrl);
    shortUrlRepository.delete.mockResolvedValue(undefined);

    await deleteShortUrlUseCase.execute(data);

    expect(shortUrlRepository.getById).toHaveBeenCalledWith(data.id);
    expect(shortUrlRepository.delete).toHaveBeenCalledWith(existingShortUrl);
  });

  it('should throw NotFound error when short URL does not exist', async () => {
    const data: DeleteShortUrl = {
      id: '999',
      userId: '1',
    };

    shortUrlRepository.getById.mockResolvedValue(null);

    let error: Error | undefined;
    try {
      await deleteShortUrlUseCase.execute(data);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('URL encurtada não encontrada');
    expect(shortUrlRepository.getById).toHaveBeenCalledWith(data.id);
    expect(shortUrlRepository.delete).not.toHaveBeenCalled();
  });
});

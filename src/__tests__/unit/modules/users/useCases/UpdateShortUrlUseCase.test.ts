import { UpdateShortUrlUseCase } from '@/modules/users/useCases/UpdateShortUrlUseCase';
import { IShortUrlRepository } from '@/modules/users/repositories/IShortUrlRepository';
import { UpdateShortUrl } from '@/modules/users/dtos/UpdateShortUrlDTO';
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

describe('UpdateShortUrlUseCase', () => {
  const updateShortUrlUseCase = new UpdateShortUrlUseCase(
    mockShortUrlRepository,
  );
  const shortUrlRepository =
    mockShortUrlRepository as jest.Mocked<IShortUrlRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should update short URL successfully', async () => {
    const data: UpdateShortUrl = {
      id: '1',
      originalUrl: 'https://www.example.com/updated-url',
      userId: '1',
    };

    const existingShortUrl: ShortUrl = {
      id: '1',
      code: 'abc123',
      originalUrl: 'https://www.example.com/old-url',
      shortUrl: 'http://localhost:3000/abc123',
      user: { id: '1' } as User,
      urlAccessLogs: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    shortUrlRepository.getById.mockResolvedValue(existingShortUrl);
    shortUrlRepository.update.mockResolvedValue(undefined);

    await updateShortUrlUseCase.execute(data);

    expect(shortUrlRepository.getById).toHaveBeenCalledWith(data.id);
    expect(shortUrlRepository.update).toHaveBeenCalledWith({
      id: data.id,
      originalUrl: data.originalUrl,
    });
  });

  it('should throw NotFound error when short URL does not exist', async () => {
    const data: UpdateShortUrl = {
      id: '999',
      originalUrl: 'https://www.example.com/updated-url',
      userId: '1',
    };

    shortUrlRepository.getById.mockResolvedValue(null);

    let error: Error | undefined;
    try {
      await updateShortUrlUseCase.execute(data);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('URL encurtada não encontrada');
    expect(shortUrlRepository.getById).toHaveBeenCalledWith(data.id);
    expect(shortUrlRepository.update).not.toHaveBeenCalled();
  });
});

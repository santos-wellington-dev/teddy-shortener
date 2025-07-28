import { CreateShortUrlUseCase } from '@/modules/users/useCases/CreateShortUrlUseCase';
import { IShortUrlRepository } from '@/modules/users/repositories/IShortUrlRepository';
import { CreateShortUrl } from '@/modules/users/dtos/CreateShortUrlDTO';
import { ShortUrl } from '@/modules/users/infra/typeorm/entities/ShortUrl';
import { User } from '@/modules/users/infra/typeorm/entities/User';
import { generateShortCode } from '@/shared/util/GenerateShortCode';

const mockShortUrlRepository = {
  create: jest.fn(),
  getByShortCode: jest.fn(),
  getByOriginalUrl: jest.fn(),
  getById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  getAllByUser: jest.fn(),
};

jest.mock('@/shared/util/GenerateShortCode', () => ({
  generateShortCode: jest.fn(),
}));

describe('CreateShortUrlUseCase', () => {
  const createShortUrlUseCase = new CreateShortUrlUseCase(
    mockShortUrlRepository,
  );
  const shortUrlRepository =
    mockShortUrlRepository as jest.Mocked<IShortUrlRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create short URL successfully', async () => {
    const data: CreateShortUrl = {
      originalUrl:
        'https://www.example.com/very-long-url-that-needs-to-be-shortened',
      userId: '1',
    };

    const shortCode = 'abc123';
    const shortUrl: ShortUrl = {
      id: '1',
      code: shortCode,
      originalUrl: data.originalUrl,
      shortUrl: `http://localhost:3000/${shortCode}`,
      user: { id: data.userId } as User,
      urlAccessLogs: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    shortUrlRepository.getByOriginalUrl.mockResolvedValue(null);
    (generateShortCode as jest.Mock).mockReturnValue(shortCode);
    shortUrlRepository.getByShortCode.mockResolvedValue(null);
    shortUrlRepository.create.mockResolvedValue(shortUrl);

    const result = await createShortUrlUseCase.execute(data);

    expect(shortUrlRepository.getByOriginalUrl).toHaveBeenCalledWith(
      data.originalUrl,
    );
    expect(generateShortCode).toHaveBeenCalled();
    expect(shortUrlRepository.getByShortCode).toHaveBeenCalledWith(shortCode);
    expect(shortUrlRepository.create).toHaveBeenCalledWith({
      code: shortCode,
      originalUrl: data.originalUrl,
      shortUrl: `http://localhost:3000/${shortCode}`,
      user: { id: data.userId },
    });
    expect(result).toEqual({
      shortUrl: shortUrl.shortUrl,
      shortCode: shortUrl.code,
      originalUrl: shortUrl.originalUrl,
    });
  });

  it('should return existing short URL if already exists for same user', async () => {
    const data: CreateShortUrl = {
      originalUrl:
        'https://www.example.com/very-long-url-that-needs-to-be-shortened',
      userId: '1',
    };

    const existingShortUrl: ShortUrl = {
      id: '1',
      code: 'abc123',
      originalUrl: data.originalUrl,
      shortUrl: 'http://localhost:3000/abc123',
      user: { id: data.userId } as User,
      urlAccessLogs: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    shortUrlRepository.getByOriginalUrl.mockResolvedValue(existingShortUrl);

    const result = await createShortUrlUseCase.execute(data);

    expect(shortUrlRepository.getByOriginalUrl).toHaveBeenCalledWith(
      data.originalUrl,
    );
    expect(result).toEqual({
      shortUrl: existingShortUrl.shortUrl,
      shortCode: existingShortUrl.code,
      originalUrl: existingShortUrl.originalUrl,
    });
    expect(shortUrlRepository.create).not.toHaveBeenCalled();
  });
});

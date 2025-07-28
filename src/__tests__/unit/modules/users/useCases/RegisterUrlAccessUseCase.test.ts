import { RegisterUrlAccessUseCase } from '@/modules/users/useCases/RegisterUrlAccessUseCase';
import { IShortUrlRepository } from '@/modules/users/repositories/IShortUrlRepository';
import { IUrlAccessLogRepository } from '@/modules/users/repositories/IUrlAccessLogRepository';
import { RegisterUrlAccess } from '@/modules/users/dtos/RegisterUrlAccessDTO';
import { ShortUrl } from '@/modules/users/infra/typeorm/entities/ShortUrl';
import { UrlAccessLog } from '@/modules/users/infra/typeorm/entities/UrlAccessLog';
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

const mockUrlAccessLogRepository = {
  create: jest.fn(),
  getByShortUrlId: jest.fn(),
  getAll: jest.fn(),
};

describe('RegisterUrlAccessUseCase', () => {
  const registerUrlAccessUseCase = new RegisterUrlAccessUseCase(
    mockShortUrlRepository,
    mockUrlAccessLogRepository,
  );
  const shortUrlRepository =
    mockShortUrlRepository as jest.Mocked<IShortUrlRepository>;
  const urlAccessLogRepository =
    mockUrlAccessLogRepository as jest.Mocked<IUrlAccessLogRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should register URL access successfully', async () => {
    const data: RegisterUrlAccess = {
      code: 'abc123',
      clientAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      ipAddress: '192.168.1.1',
    };

    const shortUrl: ShortUrl = {
      id: '1',
      code: 'abc123',
      originalUrl: 'https://www.example.com/very-long-url',
      shortUrl: 'http://localhost:3000/abc123',
      user: { id: '1' } as User,
      urlAccessLogs: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const urlAccessLog: UrlAccessLog = {
      id: '1',
      shortUrl,
      clientAgent: data.clientAgent,
      ipAddress: data.ipAddress,
      accessedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    shortUrlRepository.getByShortCode.mockResolvedValue(shortUrl);
    urlAccessLogRepository.create.mockResolvedValue(urlAccessLog);

    const result = await registerUrlAccessUseCase.execute(data);

    expect(shortUrlRepository.getByShortCode).toHaveBeenCalledWith(data.code);
    expect(urlAccessLogRepository.create).toHaveBeenCalledWith({
      shortUrl: { id: shortUrl.id },
      clientAgent: data.clientAgent,
      ipAddress: data.ipAddress,
      code: data.code,
      accessedAt: expect.any(Date),
    });
    expect(result).toEqual({
      originalUrl: shortUrl.originalUrl,
    });
  });

  it('should throw NotFound error when short URL does not exist', async () => {
    const data: RegisterUrlAccess = {
      code: 'nonexistent',
      clientAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      ipAddress: '192.168.1.1',
    };

    shortUrlRepository.getByShortCode.mockResolvedValue(null);

    let error: Error | undefined;
    try {
      await registerUrlAccessUseCase.execute(data);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('URL encurtada não encontrada');
    expect(shortUrlRepository.getByShortCode).toHaveBeenCalledWith(data.code);
    expect(urlAccessLogRepository.create).not.toHaveBeenCalled();
  });
});

import { GetAllShortUrlsByUserUseCase } from '@/modules/users/useCases/GetAllShortUrlsByUserUseCase';
import { IShortUrlRepository } from '@/modules/users/repositories/IShortUrlRepository';
import { GetAllShortUrlsByUser } from '@/modules/users/dtos/GetAllShortUrlsByUserDTO';

const mockShortUrlRepository = {
  create: jest.fn(),
  getByShortCode: jest.fn(),
  getByOriginalUrl: jest.fn(),
  getById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  getAllByUser: jest.fn(),
};

describe('GetAllShortUrlsByUserUseCase', () => {
  let getAllShortUrlsByUserUseCase: GetAllShortUrlsByUserUseCase;
  let shortUrlRepository: jest.Mocked<IShortUrlRepository>;

  beforeEach(() => {
    jest.clearAllMocks();

    getAllShortUrlsByUserUseCase = new GetAllShortUrlsByUserUseCase(
      mockShortUrlRepository,
    );
    shortUrlRepository = mockShortUrlRepository;
  });

  it('should return all short URLs for user successfully', async () => {
    const data: GetAllShortUrlsByUser = {
      userId: '1',
      page: 1,
      size: 10,
    };

    const shortUrls = {
      currentPage: 1,
      totalItems: 2,
      totalPages: 1,
      content: [
        {
          id: '1',
          createdAt: new Date(),
          code: 'abc123',
          originalUrl: 'https://www.example.com/very-long-url-1',
          shortUrl: 'http://localhost:3000/abc123',
          userId: '1',
          userName: 'John Doe',
          userEmail: 'john@example.com',
          accessCount: 5,
        },
        {
          id: '2',
          createdAt: new Date(),
          code: 'def456',
          originalUrl: 'https://www.example.com/very-long-url-2',
          shortUrl: 'http://localhost:3000/def456',
          userId: '1',
          userName: 'John Doe',
          userEmail: 'john@example.com',
          accessCount: 3,
        },
      ],
    };

    shortUrlRepository.getAllByUser.mockResolvedValue(shortUrls);

    const result = await getAllShortUrlsByUserUseCase.execute(data);

    expect(shortUrlRepository.getAllByUser).toHaveBeenCalledWith(data);
    expect(result).toEqual(shortUrls);
  });

  it('should return empty array when user has no short URLs', async () => {
    const data: GetAllShortUrlsByUser = {
      userId: '1',
      page: 1,
      size: 10,
    };

    const emptyResponse = {
      currentPage: 1,
      totalItems: 0,
      totalPages: 0,
      content: [],
    };

    shortUrlRepository.getAllByUser.mockResolvedValue(emptyResponse);

    const result = await getAllShortUrlsByUserUseCase.execute(data);

    expect(shortUrlRepository.getAllByUser).toHaveBeenCalledWith(data);
    expect(result).toEqual(emptyResponse);
  });
});

import { GetAllUserUseCase } from '@/modules/users/useCases/GetAllUserUseCase';
import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { GetAllUser } from '@/modules/users/dtos/GetAllUserDTO';

const mockUserRepository = {
  getByEmail: jest.fn(),
  create: jest.fn(),
  getById: jest.fn(),
  getByEmailAndNotId: jest.fn(),
  getByEmailWithPassword: jest.fn(),
  updatePassword: jest.fn(),
  getAll: jest.fn(),
  delete: jest.fn(),
  update: jest.fn(),
};

describe('GetAllUserUseCase', () => {
  let getAllUserUseCase: GetAllUserUseCase;
  let userRepository: jest.Mocked<IUserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();

    getAllUserUseCase = new GetAllUserUseCase(mockUserRepository);
    userRepository = mockUserRepository;
  });

  it('should return all users successfully', async () => {
    const data: GetAllUser = {
      page: 1,
      size: 10,
    };

    const users = {
      currentPage: 1,
      totalItems: 2,
      totalPages: 1,
      content: [
        {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          password: 'hashedPassword',
          shortUrls: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'Jane Smith',
          email: 'jane@example.com',
          password: 'hashedPassword',
          shortUrls: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    };

    userRepository.getAll.mockResolvedValue(users);

    const result = await getAllUserUseCase.execute(data);

    expect(userRepository.getAll).toHaveBeenCalledWith(data);
    expect(result).toEqual(users);
  });

  it('should return empty array when no users exist', async () => {
    const data: GetAllUser = {
      page: 1,
      size: 10,
    };

    const emptyResponse = {
      currentPage: 1,
      totalItems: 0,
      totalPages: 0,
      content: [],
    };

    userRepository.getAll.mockResolvedValue(emptyResponse);

    const result = await getAllUserUseCase.execute(data);

    expect(userRepository.getAll).toHaveBeenCalledWith(data);
    expect(result).toEqual(emptyResponse);
  });
});

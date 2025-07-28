import { GetUserByIdUseCase } from '@/modules/users/useCases/GetUserByIdUseCase';
import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { User } from '@/modules/users/infra/typeorm/entities/User';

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

describe('GetUserByIdUseCase', () => {
  const getUserByIdUseCase = new GetUserByIdUseCase(mockUserRepository);
  const userRepository = mockUserRepository as jest.Mocked<IUserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return user without password when user exists', async () => {
    const userId = '1';
    const user: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userRepository.getById.mockResolvedValue(user);

    const result = await getUserByIdUseCase.execute(userId);

    expect(userRepository.getById).toHaveBeenCalledWith(userId);
    expect(result).toEqual({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      shortUrls: [],
      createdAt: expect.any(Date),
      updatedAt: expect.any(Date),
    });
    expect(result).not.toHaveProperty('password');
  });

  it('should throw NotFound error when user does not exist', async () => {
    const userId = '999';
    userRepository.getById.mockResolvedValue(null);

    let error: Error | undefined;
    try {
      await getUserByIdUseCase.execute(userId);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('Usuário não encontrado');
    expect(userRepository.getById).toHaveBeenCalledWith(userId);
  });
});

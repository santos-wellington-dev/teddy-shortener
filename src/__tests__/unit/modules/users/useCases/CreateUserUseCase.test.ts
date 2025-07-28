import { CreateUserUseCase } from '@/modules/users/useCases/CreateUserUseCase';
import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { CreateUser } from '@/modules/users/dtos/CreateUserDTO';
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

describe('CreateUserUseCase', () => {
  const createUserUseCase = new CreateUserUseCase(mockUserRepository);
  const userRepository = mockUserRepository as jest.Mocked<IUserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a user successfully', async () => {
    const userData: CreateUser = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password123!',
      confirmPassword: 'Password123!',
    };

    const createdUser: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userRepository.getByEmail.mockResolvedValue(null);
    userRepository.create.mockResolvedValue(createdUser);

    const result = await createUserUseCase.execute(userData);

    expect(userRepository.getByEmail).toHaveBeenCalledWith(userData.email);
    expect(userRepository.create).toHaveBeenCalledWith(userData);
    expect(result).toEqual({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      shortUrls: [],
      createdAt: expect.any(Date),
      updatedAt: expect.any(Date),
    });
  });

  it('should throw Conflict error when user already exists', async () => {
    const userData: CreateUser = {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password123!',
      confirmPassword: 'Password123!',
    };

    const existingUser: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userRepository.getByEmail.mockResolvedValue(existingUser);

    let error: Error | undefined;
    try {
      await createUserUseCase.execute(userData);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe(
      'Já existe um usuário cadastrado com esse e-mail',
    );
    expect(userRepository.getByEmail).toHaveBeenCalledWith(userData.email);
    expect(userRepository.create).not.toHaveBeenCalled();
  });
});

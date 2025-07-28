import { container } from 'tsyringe';

import { DeleteUserUseCase } from '@/modules/users/useCases/DeleteUserUseCase';
import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { User } from '@/modules/users/infra/typeorm/entities/User';
import { GetUserByIdUseCase } from '@/modules/users/useCases/GetUserByIdUseCase';
import NotFound from '@/shared/errors/notFound';

jest.mock('tsyringe', () => ({
  ...jest.requireActual('tsyringe'),
  container: {
    resolve: jest.fn(),
  },
}));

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

const mockGetUserByIdUseCase = {
  execute: jest.fn(),
};

describe('DeleteUserUseCase', () => {
  const deleteUserUseCase = new DeleteUserUseCase(mockUserRepository);
  const userRepository = mockUserRepository as jest.Mocked<IUserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    (container.resolve as jest.Mock).mockReturnValue(mockGetUserByIdUseCase);
  });

  it('should delete user successfully', async () => {
    const userId = '1';
    const existingUser: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockGetUserByIdUseCase.execute.mockResolvedValue(existingUser);
    userRepository.delete.mockResolvedValue(undefined);

    await deleteUserUseCase.execute(userId);

    expect(container.resolve).toHaveBeenCalledWith(GetUserByIdUseCase);
    expect(mockGetUserByIdUseCase.execute).toHaveBeenCalledWith(userId);
    expect(userRepository.delete).toHaveBeenCalledWith(userId);
  });

  it('should throw error when user does not exist', async () => {
    const userId = '999';
    const notFoundError = new NotFound('Usuário não encontrado');

    mockGetUserByIdUseCase.execute.mockRejectedValue(notFoundError);

    let error: Error | undefined;
    try {
      await deleteUserUseCase.execute(userId);
    } catch (err) {
      error = err as Error;
    }

    expect(container.resolve).toHaveBeenCalledWith(GetUserByIdUseCase);
    expect(error).toBeDefined();
    expect(error?.message).toBe('Usuário não encontrado');
    expect(mockGetUserByIdUseCase.execute).toHaveBeenCalledWith(userId);
    expect(userRepository.delete).not.toHaveBeenCalled();
  });
});

import { container } from 'tsyringe';

import { UpdateUserUseCase } from '@/modules/users/useCases/UpdateUserUseCase';
import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { UpdateUser } from '@/modules/users/dtos/UpdateUserDTO';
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

describe('UpdateUserUseCase', () => {
  const updateUserUseCase = new UpdateUserUseCase(mockUserRepository);
  const userRepository = mockUserRepository as jest.Mocked<IUserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    (container.resolve as jest.Mock).mockReturnValue(mockGetUserByIdUseCase);
  });

  it('should update user successfully', async () => {
    const updateData: UpdateUser = {
      id: '1',
      name: 'John Updated',
      email: 'john.updated@example.com',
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

    const updatedUser: User = {
      ...existingUser,
      ...updateData,
      updatedAt: new Date(),
    };

    mockGetUserByIdUseCase.execute.mockResolvedValue(existingUser);
    userRepository.getByEmailAndNotId.mockResolvedValue(null);
    userRepository.update.mockResolvedValue(updatedUser);

    const result = await updateUserUseCase.execute(updateData);

    expect(container.resolve).toHaveBeenCalledWith(GetUserByIdUseCase);
    expect(mockGetUserByIdUseCase.execute).toHaveBeenCalledWith(updateData.id);
    expect(userRepository.getByEmailAndNotId).toHaveBeenCalledWith(
      updateData.email,
      updateData.id,
    );
    expect(userRepository.update).toHaveBeenCalledWith(updateData);
    expect(result).toEqual({
      id: '1',
      name: 'John Updated',
      email: 'john.updated@example.com',
      password: 'hashedPassword',
      shortUrls: [],
      createdAt: expect.any(Date),
      updatedAt: expect.any(Date),
    });
  });

  it('should throw NotFound error when user does not exist', async () => {
    const updateData: UpdateUser = {
      id: '999',
      name: 'John Updated',
      email: 'john.updated@example.com',
    };

    const notFoundError = new NotFound('Usuário não encontrado');
    mockGetUserByIdUseCase.execute.mockRejectedValue(notFoundError);

    let error: Error | undefined;
    try {
      await updateUserUseCase.execute(updateData);
    } catch (err) {
      error = err as Error;
    }

    expect(container.resolve).toHaveBeenCalledWith(GetUserByIdUseCase);
    expect(error).toBeDefined();
    expect(error?.message).toBe('Usuário não encontrado');
    expect(mockGetUserByIdUseCase.execute).toHaveBeenCalledWith(updateData.id);
    expect(userRepository.update).not.toHaveBeenCalled();
  });
});

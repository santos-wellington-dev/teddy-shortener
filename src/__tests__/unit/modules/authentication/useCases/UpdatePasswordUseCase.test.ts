import { UpdatePasswordUseCase } from '@/modules/authentication/useCases/UpdatePasswordUseCase';
import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { UpdatePassword } from '@/modules/authentication/dtos/UpdatePasswordDTO';
import { User } from '@/modules/users/infra/typeorm/entities/User';
import { comparePassword } from '@/shared/util/Password';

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

jest.mock('@/shared/util/Password', () => ({
  comparePassword: jest.fn(),
}));

describe('UpdatePasswordUseCase', () => {
  const updatePasswordUseCase = new UpdatePasswordUseCase(mockUserRepository);
  const userRepository = mockUserRepository as jest.Mocked<IUserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should update password successfully', async () => {
    const data: UpdatePassword = {
      userId: '1',
      oldPassword: 'OldPassword123!',
      password: 'NewPassword123!',
      confirmPassword: 'NewPassword123!',
    };

    const user: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedOldPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userRepository.getById.mockResolvedValue(user);
    (comparePassword as jest.Mock).mockResolvedValue(true);
    userRepository.updatePassword.mockResolvedValue(undefined);

    const result = await updatePasswordUseCase.execute(data);

    expect(userRepository.getById).toHaveBeenCalledWith(data.userId);
    expect(comparePassword).toHaveBeenCalledWith(
      data.oldPassword,
      user.password,
    );
    expect(userRepository.updatePassword).toHaveBeenCalledWith({
      id: data.userId,
      password: data.password,
    });
    expect(result).toEqual({ mensagem: 'Senha atualizada com sucesso!' });
  });

  it('should throw BadRequest error when user does not exist', async () => {
    const data: UpdatePassword = {
      userId: '999',
      oldPassword: 'OldPassword123!',
      password: 'NewPassword123!',
      confirmPassword: 'NewPassword123!',
    };

    userRepository.getById.mockResolvedValue(null);

    let error: Error | undefined;
    try {
      await updatePasswordUseCase.execute(data);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('Usuário inválido');
    expect(userRepository.getById).toHaveBeenCalledWith(data.userId);
    expect(comparePassword).not.toHaveBeenCalled();
    expect(userRepository.updatePassword).not.toHaveBeenCalled();
  });

  it('should throw BadRequest error when old password is incorrect', async () => {
    const data: UpdatePassword = {
      userId: '1',
      oldPassword: 'WrongPassword123!',
      password: 'NewPassword123!',
      confirmPassword: 'NewPassword123!',
    };

    const user: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedOldPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userRepository.getById.mockResolvedValue(user);
    (comparePassword as jest.Mock).mockResolvedValue(false);

    let error: Error | undefined;
    try {
      await updatePasswordUseCase.execute(data);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('A senha atual é inválida');
    expect(userRepository.getById).toHaveBeenCalledWith(data.userId);
    expect(comparePassword).toHaveBeenCalledWith(
      data.oldPassword,
      user.password,
    );
    expect(userRepository.updatePassword).not.toHaveBeenCalled();
  });

  it('should throw BadRequest error when new password is the same as old password', async () => {
    const data: UpdatePassword = {
      userId: '1',
      oldPassword: 'SamePassword123!',
      password: 'SamePassword123!',
      confirmPassword: 'SamePassword123!',
    };

    const user: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedSamePassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userRepository.getById.mockResolvedValue(user);
    (comparePassword as jest.Mock).mockResolvedValue(true);

    let error: Error | undefined;
    try {
      await updatePasswordUseCase.execute(data);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe(
      'A nova senha deve ser diferente da senha atual',
    );
    expect(userRepository.getById).toHaveBeenCalledWith(data.userId);
    expect(comparePassword).toHaveBeenCalledWith(
      data.oldPassword,
      user.password,
    );
    expect(userRepository.updatePassword).not.toHaveBeenCalled();
  });
});

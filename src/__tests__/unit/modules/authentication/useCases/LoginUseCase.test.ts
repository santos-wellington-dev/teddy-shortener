import { LoginUseCase } from '@/modules/authentication/useCases/LoginUseCase';
import { IUserRepository } from '@/modules/users/repositories/IUserRepository';
import { LoginData } from '@/modules/authentication/dtos/LoginDTO';
import { User } from '@/modules/users/infra/typeorm/entities/User';
import { comparePassword } from '@/shared/util/Password';
import { createToken } from '@/modules/authentication/useCases/manageToken';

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

jest.mock('@/modules/authentication/useCases/manageToken', () => ({
  createToken: jest.fn(),
}));

describe('LoginUseCase', () => {
  const loginUseCase = new LoginUseCase(mockUserRepository);
  const userRepository = mockUserRepository as jest.Mocked<IUserRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should login successfully with valid credentials', async () => {
    const loginData: LoginData = {
      email: 'john@example.com',
      password: 'Password123!',
    };

    const user: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const token = 'jwt-token-here';

    userRepository.getByEmailWithPassword.mockResolvedValue(user);
    (comparePassword as jest.Mock).mockResolvedValue(true);
    (createToken as jest.Mock).mockReturnValue(token);

    const result = await loginUseCase.execute(loginData);

    expect(userRepository.getByEmailWithPassword).toHaveBeenCalledWith(
      loginData.email,
    );
    expect(comparePassword).toHaveBeenCalledWith(
      loginData.password,
      user.password,
    );
    expect(createToken).toHaveBeenCalledWith({
      email: user.email,
      name: user.name,
      sub: user.id,
    });
    expect(result).toEqual({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  });

  it('should throw BadRequest error when user does not exist', async () => {
    const loginData: LoginData = {
      email: 'nonexistent@example.com',
      password: 'Password123!',
    };

    userRepository.getByEmailWithPassword.mockResolvedValue(null);

    let error: Error | undefined;
    try {
      await loginUseCase.execute(loginData);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('E-mail ou senha incorretos');
    expect(userRepository.getByEmailWithPassword).toHaveBeenCalledWith(
      loginData.email,
    );
    expect(comparePassword).not.toHaveBeenCalled();
    expect(createToken).not.toHaveBeenCalled();
  });

  it('should throw BadRequest error when password is incorrect', async () => {
    const loginData: LoginData = {
      email: 'john@example.com',
      password: 'wrongpassword',
    };

    const user: User = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'hashedPassword',
      shortUrls: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userRepository.getByEmailWithPassword.mockResolvedValue(user);
    (comparePassword as jest.Mock).mockResolvedValue(false);

    let error: Error | undefined;
    try {
      await loginUseCase.execute(loginData);
    } catch (err) {
      error = err as Error;
    }

    expect(error).toBeDefined();
    expect(error?.message).toBe('E-mail ou senha incorretos');
    expect(userRepository.getByEmailWithPassword).toHaveBeenCalledWith(
      loginData.email,
    );
    expect(comparePassword).toHaveBeenCalledWith(
      loginData.password,
      user.password,
    );
    expect(createToken).not.toHaveBeenCalled();
  });
});

import { AbstractEntityHelperColumns } from '../../../shared/infra/typeorm/entities/AbstractEntity';
import { User } from '../infra/typeorm/entities/User';
import { IPageRequest } from '../../../shared/dtos/IPageRequest';
import { IPageResponse } from '../../../shared/dtos/IPageResponse';

import { StrictOmit } from '@/shared/util/types/StrictOmitType';

export type UserSaveInput = StrictOmit<
  User,
  AbstractEntityHelperColumns | 'id' | 'shortUrls'
>;

export type UserUpdateInput = StrictOmit<
  User,
  AbstractEntityHelperColumns | 'password' | 'shortUrls'
>;
export type UserUpdatePasswordInput = Pick<User, 'id' | 'password'>;

export type GetAllUser = IPageRequest<{
  name?: string;
  email?: string;
}> &
  Required<Pick<IPageRequest, 'page' | 'size'>>;

interface IUserRepository {
  create(data: UserSaveInput): Promise<User>;
  getById(id: string): Promise<User | null>;
  getByEmail(email: string): Promise<User | null>;
  getByEmailAndNotId(email: string, id: string): Promise<User | null>;
  getByEmailWithPassword(email: string): Promise<User | null>;
  updatePassword(data: UserUpdatePasswordInput): Promise<void>;
  getAll(data: GetAllUser): Promise<IPageResponse<User>>;
  delete(id: string): Promise<void>;
  update(data: UserUpdateInput): Promise<User>;
}

export { IUserRepository };

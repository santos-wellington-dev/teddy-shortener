import { IPageRequest } from '../../../shared/dtos/IPageRequest';
import { IPageResponse } from '../../../shared/dtos/IPageResponse';
import { AbstractEntityHelperColumns } from '../../../shared/infra/typeorm/entities/AbstractEntity';
import { StrictOmit } from '../../../shared/util/types/StrictOmitType';
import { ShortUrl } from '../infra/typeorm/entities/ShortUrl';

export type ShortUrlSaveInput = StrictOmit<
  ShortUrl,
  AbstractEntityHelperColumns | 'id' | 'user' | 'urlAccessLogs'
> & {
  user: {
    id?: string;
  };
};

export type GetAllByUser = IPageRequest<{
  code?: string;
  originalUrl?: string;
  shortUrl?: string;
}> &
  Required<Pick<IPageRequest, 'page' | 'size'>>;

export type ShortUrlUpdateInput = {
  id: string;
  originalUrl: string;
};

export type ShortUrlWithAccessCount = {
  id: string;
  createdAt: Date;
  code: string;
  originalUrl: string;
  shortUrl: string;
  userId: string;
  userName: string;
  userEmail: string;
  accessCount: number;
};

export interface IShortUrlRepository {
  create(data: ShortUrlSaveInput): Promise<ShortUrl>;
  getByShortCode(code: string): Promise<ShortUrl | null>;
  getByOriginalUrl(originalUrl: string): Promise<ShortUrl | null>;
  getById(id: string): Promise<ShortUrl | null>;
  update(data: ShortUrlUpdateInput): Promise<void>;
  delete(shortUrl: ShortUrl): Promise<void>;
  getAllByUser(
    data: GetAllByUser & { userId: string },
  ): Promise<IPageResponse<ShortUrlWithAccessCount>>;
}

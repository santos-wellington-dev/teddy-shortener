import { UrlAccessLog } from '../infra/typeorm/entities/UrlAccessLog';
import { AbstractEntityHelperColumns } from '../../../shared/infra/typeorm/entities/AbstractEntity';
import { StrictOmit } from '../../../shared/util/types/StrictOmitType';

export type UrlAccessLogSaveInput = StrictOmit<
  UrlAccessLog,
  AbstractEntityHelperColumns | 'id' | 'shortUrl'
> & {
  shortUrl: {
    id: string;
  };
};

export interface IUrlAccessLogRepository {
  create(data: UrlAccessLogSaveInput): Promise<UrlAccessLog>;
}

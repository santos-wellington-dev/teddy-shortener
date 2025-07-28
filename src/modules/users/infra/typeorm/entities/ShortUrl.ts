import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import { User } from './User';
import { UrlAccessLog } from './UrlAccessLog';

import { AbstractEntity } from '@/shared/infra/typeorm/entities/AbstractEntity';

@Entity('short_urls')
export class ShortUrl extends AbstractEntity {
  @Column({ type: 'varchar', length: 6 })
  code: string;

  @Column({ type: 'varchar', name: 'original_url', length: 255 })
  originalUrl: string;

  @Column({ type: 'varchar', name: 'short_url', length: 255 })
  shortUrl: string;

  @Index()
  @ManyToOne(() => User, (user) => user.shortUrls)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => UrlAccessLog, (urlAccessLog) => urlAccessLog.shortUrl, {
    cascade: ['soft-remove'],
  })
  urlAccessLogs: UrlAccessLog[];
}

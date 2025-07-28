import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';

import { ShortUrl } from './ShortUrl';

import { AbstractEntity } from '@/shared/infra/typeorm/entities/AbstractEntity';

@Entity('url_access_logs')
export class UrlAccessLog extends AbstractEntity {
  @Column({ type: 'timestamptz', name: 'accessed_at' })
  accessedAt: Date;

  @Column({ type: 'varchar', name: 'ip_address', length: 45 })
  ipAddress: string;

  @Column({ type: 'varchar', name: 'client_agent', length: 255 })
  clientAgent: string;

  @Index()
  @ManyToOne(() => ShortUrl, (shortUrl) => shortUrl.urlAccessLogs, {
    nullable: false,
    orphanedRowAction: 'soft-delete',
  })
  @JoinColumn({ name: 'short_url_id' })
  shortUrl: ShortUrl;
}

import { Column, Entity, OneToMany } from 'typeorm';

import { AbstractEntity } from '@/shared/infra/typeorm/entities/AbstractEntity';
import { ShortUrl } from './ShortUrl';

@Entity('users')
export class User extends AbstractEntity {
  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, select: false })
  password: string;

  @OneToMany(() => ShortUrl, (shortUrl) => shortUrl.user)
  shortUrls: ShortUrl[];
}

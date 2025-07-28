import { Column, Entity, OneToMany } from 'typeorm';

import { ShortUrl } from './ShortUrl';

import { AbstractEntity } from '@/shared/infra/typeorm/entities/AbstractEntity';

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

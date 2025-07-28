import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTables1753484078110 implements MigrationInterface {
  name = 'CreateTables1753484078110';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "url_access_logs" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "deleted_at" TIMESTAMP WITH TIME ZONE, "accessed_at" TIMESTAMP WITH TIME ZONE NOT NULL, "ip_address" character varying(45) NOT NULL, "client_agent" character varying(255) NOT NULL, "short_url_id" uuid NOT NULL, CONSTRAINT "PK_59c58d44e68752e02eea7299184" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_8c5dede3b601c082d1f2d1fca9" ON "url_access_logs" ("short_url_id") `,
    );
    await queryRunner.query(
      `CREATE TABLE "short_urls" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "deleted_at" TIMESTAMP WITH TIME ZONE, "code" character varying(6) NOT NULL, "original_url" character varying(255) NOT NULL, "short_url" character varying(255) NOT NULL, "user_id" uuid, CONSTRAINT "UQ_36d7fc390c3e722f91a46838833" UNIQUE ("code"), CONSTRAINT "PK_0bee0ef97594699927c1b7c81a3" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_83eab97d295d99b01b4ca4afab" ON "short_urls" ("user_id") `,
    );
    await queryRunner.query(
      `CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT now(), "deleted_at" TIMESTAMP WITH TIME ZONE, "name" character varying(255) NOT NULL, "email" character varying(255) NOT NULL, "password" character varying(255) NOT NULL, CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "url_access_logs" ADD CONSTRAINT "FK_8c5dede3b601c082d1f2d1fca9a" FOREIGN KEY ("short_url_id") REFERENCES "short_urls"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "short_urls" ADD CONSTRAINT "FK_83eab97d295d99b01b4ca4afab8" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "short_urls" DROP CONSTRAINT "FK_83eab97d295d99b01b4ca4afab8"`,
    );
    await queryRunner.query(
      `ALTER TABLE "url_access_logs" DROP CONSTRAINT "FK_8c5dede3b601c082d1f2d1fca9a"`,
    );
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_83eab97d295d99b01b4ca4afab"`,
    );
    await queryRunner.query(`DROP TABLE "short_urls"`);
    await queryRunner.query(
      `DROP INDEX "public"."IDX_8c5dede3b601c082d1f2d1fca9"`,
    );
    await queryRunner.query(`DROP TABLE "url_access_logs"`);
  }
}

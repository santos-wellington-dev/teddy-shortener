import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveCodeUnique1753636205308 implements MigrationInterface {
  name = 'RemoveCodeUnique1753636205308';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "short_urls" DROP CONSTRAINT "UQ_36d7fc390c3e722f91a46838833"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "short_urls" ADD CONSTRAINT "UQ_36d7fc390c3e722f91a46838833" UNIQUE ("code")`,
    );
  }
}

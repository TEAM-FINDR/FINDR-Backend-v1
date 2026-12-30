import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddProfileItemMetadata1798500000011 implements MigrationInterface {
  name = 'AddProfileItemMetadata1798500000011';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "profile_certifications" ADD COLUMN "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb`);
    await queryRunner.query(`ALTER TABLE "profile_educations" ADD COLUMN "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb`);
    await queryRunner.query(`ALTER TABLE "profile_experiences" ADD COLUMN "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb`);
    await queryRunner.query(`ALTER TABLE "profile_skills" ADD COLUMN "metadata" jsonb NOT NULL DEFAULT '{}'::jsonb`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "profile_skills" DROP COLUMN "metadata"`);
    await queryRunner.query(`ALTER TABLE "profile_experiences" DROP COLUMN "metadata"`);
    await queryRunner.query(`ALTER TABLE "profile_educations" DROP COLUMN "metadata"`);
    await queryRunner.query(`ALTER TABLE "profile_certifications" DROP COLUMN "metadata"`);
  }
}

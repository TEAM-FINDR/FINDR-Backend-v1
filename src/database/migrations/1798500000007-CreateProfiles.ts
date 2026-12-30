import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProfiles1798500000007 implements MigrationInterface {
  name = 'CreateProfiles1798500000007';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "profiles" (
        "user_id" uuid PRIMARY KEY REFERENCES "users"("id") ON DELETE CASCADE,
        "birth_year" integer NULL,
        "region" text NULL,
        "status" text NULL,
        "interests" text[] NOT NULL DEFAULT '{}',
        "updated_at" timestamptz(3) NOT NULL DEFAULT now()
      )
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "profiles"`);
  }
}

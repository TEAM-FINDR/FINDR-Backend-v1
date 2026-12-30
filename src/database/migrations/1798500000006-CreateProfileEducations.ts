import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProfileEducations1798500000006 implements MigrationInterface {
  name = 'CreateProfileEducations1798500000006';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "profile_educations" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "name" varchar(100) NOT NULL,
        "acquired_at" date NULL,
        "created_at" timestamptz(3) NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`CREATE INDEX "profile_educations_list_cursor_idx" ON "profile_educations" ("user_id", "created_at" DESC, "id" DESC)`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "profile_educations"`);
  }
}

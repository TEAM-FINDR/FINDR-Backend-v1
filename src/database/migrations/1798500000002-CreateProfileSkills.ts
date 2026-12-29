import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProfileSkills1798500000002 implements MigrationInterface {
  name = 'CreateProfileSkills1798500000002';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "profile_skills" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "name" varchar(100) NOT NULL,
        "acquired_at" date NULL,
        "created_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX "profile_skills_user_name_unique"
      ON "profile_skills" ("user_id", lower("name"))
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "profile_skills"`);
  }
}

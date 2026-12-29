import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddProfileListCursorIndexes1798500000005 implements MigrationInterface {
  name = 'AddProfileListCursorIndexes1798500000005';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE INDEX "profile_skills_list_cursor_idx" ON "profile_skills" ("user_id", "created_at" DESC, "id" DESC)');
    await queryRunner.query('CREATE INDEX "profile_certifications_list_cursor_idx" ON "profile_certifications" ("user_id", "created_at" DESC, "id" DESC)');
    await queryRunner.query('CREATE INDEX "profile_experiences_list_cursor_idx" ON "profile_experiences" ("user_id", "created_at" DESC, "id" DESC)');
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP INDEX "profile_experiences_list_cursor_idx"');
    await queryRunner.query('DROP INDEX "profile_certifications_list_cursor_idx"');
    await queryRunner.query('DROP INDEX "profile_skills_list_cursor_idx"');
  }
}

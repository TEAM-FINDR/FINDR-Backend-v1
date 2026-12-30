import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateNotifications1798500000008 implements MigrationInterface {
  name = 'CreateNotifications1798500000008';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "notifications" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "type" varchar(50) NOT NULL,
        "title" varchar(200) NOT NULL,
        "body" text NOT NULL,
        "opportunity_id" uuid NULL,
        "dedupe_key" varchar(300) NOT NULL,
        "read_at" timestamptz NULL,
        "created_at" timestamptz(3) NOT NULL DEFAULT now(),
        CONSTRAINT "notifications_dedupe_key_unique" UNIQUE ("dedupe_key")
      )
    `);
    await queryRunner.query(`CREATE INDEX "notifications_user_created_idx" ON "notifications" ("user_id", "created_at" DESC, "id" DESC)`);
    await queryRunner.query(`
      CREATE INDEX "notifications_user_unread_idx" ON "notifications" ("user_id", "created_at" DESC, "id" DESC)
      WHERE "read_at" IS NULL
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "notifications"`);
  }
}

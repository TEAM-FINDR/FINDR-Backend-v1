import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTermsAndConsents1798500000011 implements MigrationInterface {
  name = 'CreateTermsAndConsents1798500000011';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "terms" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "term_key" varchar(100) NOT NULL,
        "version" integer NOT NULL CHECK ("version" > 0),
        "locale" varchar(35) NOT NULL,
        "is_required" boolean NOT NULL,
        "title" varchar(200) NOT NULL,
        "content" text NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "terms_key_version_locale_unique" UNIQUE ("term_key", "version", "locale")
      )
    `);
    await queryRunner.query(`CREATE INDEX "terms_latest_lookup_idx" ON "terms" ("term_key", "locale", "version" DESC)`);
    await queryRunner.query(`
      CREATE TABLE "user_term_consents" (
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "term_id" uuid NOT NULL REFERENCES "terms"("id") ON DELETE RESTRICT,
        "version" integer NOT NULL CHECK ("version" > 0),
        "agreed" boolean NOT NULL,
        "consented_at" timestamptz NOT NULL DEFAULT clock_timestamp(),
        PRIMARY KEY ("user_id", "term_id")
      )
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "user_term_consents"`);
    await queryRunner.query(`DROP TABLE "terms"`);
  }
}

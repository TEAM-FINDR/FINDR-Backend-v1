import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOpportunities1798500000009 implements MigrationInterface {
  name = 'CreateOpportunities1798500000009';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "organizations" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "name" varchar(200) NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "opportunities" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "organization_id" uuid NOT NULL REFERENCES "organizations"("id") ON DELETE RESTRICT,
        "title" varchar(200) NOT NULL,
        "category" varchar(50) NOT NULL,
        "region" varchar(50) NULL,
        "format" varchar(50) NULL,
        "target" text NULL,
        "benefits" text NULL,
        "recruit_starts_at" timestamptz NULL,
        "deadline_at" timestamptz(3) NULL,
        "activity_starts_on" date NULL,
        "activity_ends_on" date NULL,
        "apply_url" text NULL CHECK ("apply_url" ~* '^https?://'),
        "is_public" boolean NOT NULL DEFAULT false,
        "created_at" timestamptz(3) NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`CREATE INDEX "opportunities_organization_id_idx" ON "opportunities" ("organization_id", "created_at" DESC, "id" DESC)`);
    await queryRunner.query(`CREATE INDEX "opportunities_latest_idx" ON "opportunities" ("created_at" DESC, "id" DESC) WHERE "is_public"`);
    await queryRunner.query(`CREATE INDEX "opportunities_deadline_idx" ON "opportunities" ((COALESCE("deadline_at", '9999-12-31T00:00:00.000Z'::timestamptz)), "id") WHERE "is_public"`);
    await queryRunner.query(`
      CREATE TABLE "opportunity_apply_clicks" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "opportunity_id" uuid NOT NULL REFERENCES "opportunities"("id") ON DELETE CASCADE,
        "source" varchar(10) NOT NULL CHECK ("source" IN ('APP', 'WEB')),
        "created_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`CREATE INDEX "opportunity_apply_clicks_user_id_idx" ON "opportunity_apply_clicks" ("user_id")`);
    await queryRunner.query(`CREATE INDEX "opportunity_apply_clicks_opportunity_id_idx" ON "opportunity_apply_clicks" ("opportunity_id")`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "opportunity_apply_clicks"`);
    await queryRunner.query(`DROP TABLE "opportunities"`);
    await queryRunner.query(`DROP TABLE "organizations"`);
  }
}

import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateDevices1798500000001 implements MigrationInterface {
  name = 'CreateDevices1798500000001';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "devices" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "token" varchar(512) NOT NULL,
        "platform" varchar(20) NOT NULL CHECK ("platform" IN ('ios')),
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`CREATE UNIQUE INDEX "devices_token_unique" ON "devices" ("token")`);
    await queryRunner.query(`CREATE INDEX "devices_user_id_idx" ON "devices" ("user_id")`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "devices"`);
  }
}

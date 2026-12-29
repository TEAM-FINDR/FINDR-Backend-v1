import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSavedOpportunities1798500000009 implements MigrationInterface {
  name = 'CreateSavedOpportunities1798500000009';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "saved_opportunities" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "opportunity_id" uuid NOT NULL REFERENCES "opportunities"("id") ON DELETE CASCADE,
        "created_at" timestamptz(3) NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(`CREATE UNIQUE INDEX "saved_opportunities_user_opportunity_unique" ON "saved_opportunities" ("user_id", "opportunity_id")`);
    await queryRunner.query(`CREATE INDEX "saved_opportunities_user_created_idx" ON "saved_opportunities" ("user_id", "created_at", "id")`);
    await queryRunner.query(`CREATE INDEX "saved_opportunities_opportunity_id_idx" ON "saved_opportunities" ("opportunity_id")`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "saved_opportunities"`);
  }
}

import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1763916147388 implements MigrationInterface {
  name = 'InitialMigration1763916147388';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "token" DROP CONSTRAINT "token_subscriptionId_fkey"`,
    );
    await queryRunner.query(`DROP INDEX "public"."token_token_key"`);
    await queryRunner.query(`ALTER TABLE "token" DROP COLUMN "token"`);
    await queryRunner.query(
      `ALTER TABLE "token" ADD "token" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "token" ADD CONSTRAINT "UQ_d9959ee7e17e2293893444ea371" UNIQUE ("token")`,
    );
    await queryRunner.query(
      `ALTER TABLE "token" ALTER COLUMN "createdAt" TYPE TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "token" ALTER COLUMN "createdAt" SET DEFAULT now()`,
    );
    await queryRunner.query(`ALTER TABLE "subscription" DROP COLUMN "email"`);
    await queryRunner.query(
      `ALTER TABLE "subscription" ADD "email" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "subscription" DROP COLUMN "city"`);
    await queryRunner.query(
      `ALTER TABLE "subscription" ADD "city" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TYPE "public"."Frequency" RENAME TO "Frequency_old"`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."subscription_frequency_enum" AS ENUM('hourly', 'daily')`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "frequency" TYPE "public"."subscription_frequency_enum" USING "frequency"::"text"::"public"."subscription_frequency_enum"`,
    );
    await queryRunner.query(`DROP TYPE "public"."Frequency_old"`);
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "createdAt" TYPE TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "createdAt" SET DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "updatedAt" TYPE TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "updatedAt" SET DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "token" ADD CONSTRAINT "FK_09db629905f769680bcec78390e" FOREIGN KEY ("subscriptionId") REFERENCES "subscription"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "token" DROP CONSTRAINT "FK_09db629905f769680bcec78390e"`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "updatedAt" DROP DEFAULT`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "updatedAt" TYPE TIMESTAMP(3)`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "createdAt" TYPE TIMESTAMP(3)`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."Frequency_old" AS ENUM('hourly', 'daily')`,
    );
    await queryRunner.query(
      `ALTER TABLE "subscription" ALTER COLUMN "frequency" TYPE "public"."Frequency_old" USING "frequency"::"text"::"public"."Frequency_old"`,
    );
    await queryRunner.query(`DROP TYPE "public"."subscription_frequency_enum"`);
    await queryRunner.query(
      `ALTER TYPE "public"."Frequency_old" RENAME TO "Frequency"`,
    );
    await queryRunner.query(`ALTER TABLE "subscription" DROP COLUMN "city"`);
    await queryRunner.query(
      `ALTER TABLE "subscription" ADD "city" text NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "subscription" DROP COLUMN "email"`);
    await queryRunner.query(
      `ALTER TABLE "subscription" ADD "email" text NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "token" ALTER COLUMN "createdAt" SET DEFAULT CURRENT_TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "token" ALTER COLUMN "createdAt" TYPE TIMESTAMP(3)`,
    );
    await queryRunner.query(
      `ALTER TABLE "token" DROP CONSTRAINT "UQ_d9959ee7e17e2293893444ea371"`,
    );
    await queryRunner.query(`ALTER TABLE "token" DROP COLUMN "token"`);
    await queryRunner.query(`ALTER TABLE "token" ADD "token" text NOT NULL`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "token_token_key" ON "token" ("token") `,
    );
    await queryRunner.query(
      `ALTER TABLE "token" ADD CONSTRAINT "token_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "subscription"("id") ON DELETE CASCADE ON UPDATE CASCADE`,
    );
  }
}

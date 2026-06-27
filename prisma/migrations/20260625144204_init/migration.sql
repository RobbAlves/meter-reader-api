/*
  Warnings:

  - Made the column `measureValue` on table `Measure` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Measure" ALTER COLUMN "measureValue" SET NOT NULL;

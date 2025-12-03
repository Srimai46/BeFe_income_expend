/*
  Warnings:

  - You are about to drop the column `note` on the `expense` table. All the data in the column will be lost.
  - You are about to drop the column `note` on the `income` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `expense` DROP COLUMN `note`;

-- AlterTable
ALTER TABLE `income` DROP COLUMN `note`;

/*
  Warnings:

  - You are about to drop the column `category` on the `expense` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `expense` table. All the data in the column will be lost.
  - You are about to drop the column `category` on the `income` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `income` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `expense` DROP COLUMN `category`,
    DROP COLUMN `title`;

-- AlterTable
ALTER TABLE `income` DROP COLUMN `category`,
    DROP COLUMN `title`;

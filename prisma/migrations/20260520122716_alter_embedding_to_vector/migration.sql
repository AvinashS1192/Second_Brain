/*
  Warnings:

  - The `embedding` column on the `Content` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Content" DROP COLUMN "embedding",
ADD COLUMN     "embedding" vector(768);

ALTER TABLE "Content" 
ALTER COLUMN "embedding" TYPE vector(768) 
USING "embedding"::vector(768);

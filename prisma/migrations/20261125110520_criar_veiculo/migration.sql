/*
  Warnings:

  - A unique constraint covering the columns `[veiculo_id]` on the table `Motorista` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Motorista" ADD COLUMN     "veiculo_id" INTEGER;

-- CreateTable
CREATE TABLE "Veiculo" (
    "id" SERIAL NOT NULL,
    "placa" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "capacidade" INTEGER NOT NULL,

    CONSTRAINT "Veiculo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Motorista_veiculo_id_key" ON "Motorista"("veiculo_id");

-- AddForeignKey
ALTER TABLE "Motorista" ADD CONSTRAINT "Motorista_veiculo_id_fkey" FOREIGN KEY ("veiculo_id") REFERENCES "Veiculo"("id") ON DELETE SET NULL ON UPDATE CASCADE;

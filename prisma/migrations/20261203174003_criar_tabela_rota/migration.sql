-- CreateTable
CREATE TABLE "Rota" (
    "id" SERIAL NOT NULL,
    "origem" TEXT NOT NULL,
    "destino" TEXT NOT NULL,
    "distancia_km" DOUBLE PRECISION,
    "cidade_id" INTEGER NOT NULL,

    CONSTRAINT "Rota_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RotaEscola" (
    "rota_id" INTEGER NOT NULL,
    "escola_id" INTEGER NOT NULL,
    "ordem" INTEGER NOT NULL,

    CONSTRAINT "RotaEscola_pkey" PRIMARY KEY ("rota_id","escola_id")
);

-- CreateTable
CREATE TABLE "_RotaToVeiculo" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_RotaToVeiculo_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "RotaEscola_rota_id_ordem_key" ON "RotaEscola"("rota_id", "ordem");

-- CreateIndex
CREATE INDEX "_RotaToVeiculo_B_index" ON "_RotaToVeiculo"("B");

-- AddForeignKey
ALTER TABLE "Rota" ADD CONSTRAINT "Rota_cidade_id_fkey" FOREIGN KEY ("cidade_id") REFERENCES "Cidade"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RotaEscola" ADD CONSTRAINT "RotaEscola_rota_id_fkey" FOREIGN KEY ("rota_id") REFERENCES "Rota"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RotaEscola" ADD CONSTRAINT "RotaEscola_escola_id_fkey" FOREIGN KEY ("escola_id") REFERENCES "Escola"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RotaToVeiculo" ADD CONSTRAINT "_RotaToVeiculo_A_fkey" FOREIGN KEY ("A") REFERENCES "Rota"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RotaToVeiculo" ADD CONSTRAINT "_RotaToVeiculo_B_fkey" FOREIGN KEY ("B") REFERENCES "Veiculo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

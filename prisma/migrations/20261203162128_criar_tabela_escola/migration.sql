-- CreateTable
CREATE TABLE "Escola" (
    "id" SERIAL NOT NULL,
    "identificacao" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "cidade_id" INTEGER NOT NULL,

    CONSTRAINT "Escola_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Escola_identificacao_key" ON "Escola"("identificacao");

-- AddForeignKey
ALTER TABLE "Escola" ADD CONSTRAINT "Escola_cidade_id_fkey" FOREIGN KEY ("cidade_id") REFERENCES "Cidade"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

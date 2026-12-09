import express from "express";

import motoristaRoutes from "./routes/motorista.routes";
import responsavelRoutes from "./routes/responsaveis.routes";
import alunoRoutes from "./routes/aluno.routes";
import cidadeRoutes from "./routes/cidade.routes";
import veiculosRoutes from "./routes/veiculos.routes";
import escolaRoutes from "./routes/escola.routes";
import rotaRoutes from "./routes/rota.routes";
import rotaVeiculosRoutes from "./routes/rotaVeiculo.routes"
import rotaEscolaRoutes from "./routes/rotaEscola.routes";

import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());

app.use("/motoristas", motoristaRoutes);
app.use("/alunos", alunoRoutes);
app.use("/responsaveis", responsavelRoutes);
app.use("/cidades", cidadeRoutes)
app.use("/veiculos", veiculosRoutes)
app.use("/escolas", escolaRoutes)
app.use("/rotas", rotaRoutes);
app.use("/rotas", rotaVeiculosRoutes);
app.use("/rotas", rotaEscolaRoutes);

app.use(errorMiddleware);

export default app;


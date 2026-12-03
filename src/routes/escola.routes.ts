import { Router } from "express";

import {
  cadastrarEscolaController,
   listarEscolasController,
    buscarEscolaPorIdController,
     atualizarEscolaController,
      excluirEscolaController
} from "../controllers/escola.controller";

const escolaRoutes = Router();

escolaRoutes.post(
    "/",
    cadastrarEscolaController
    );

escolaRoutes.get(
    "/",
     listarEscolasController
    );

escolaRoutes.get(
    "/:id",
     buscarEscolaPorIdController
    );

escolaRoutes.put(
    "/:id",
     atualizarEscolaController
    );

escolaRoutes.delete(
    "/:id",
     excluirEscolaController
    );

export default escolaRoutes;

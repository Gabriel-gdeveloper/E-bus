import { Router } from "express";

import {
  adicionarEscolaRotaController,
   listarEscolasDaRotaController,
    removerEscolaRotaController
} from "../controllers/rotaEscola.controller";

const router = Router();

router.post(
    "/:id/escolas",
     adicionarEscolaRotaController
    );

router.get(
    "/:id/escolas",
     listarEscolasDaRotaController
    );

router.delete(
  "/:rotaId/escolas/:escolaId",
  removerEscolaRotaController
);

export default router;

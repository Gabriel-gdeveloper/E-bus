import { Router } from "express";

import {
  cadastrarRotaController,
    listarRotasController,
     buscarRotaPorIdController,
      atualizarRotaController,
       excluirRotaController
} from "../controllers/rota.controller";

const router = Router();

router.post(
    "/",
     cadastrarRotaController
    );
    
router.get(
    "/",
     listarRotasController
    );

router.get(
    "/:id",
     buscarRotaPorIdController
    );

router.put(
    "/:id",
     atualizarRotaController
    );

router.delete(
    "/:id",
     excluirRotaController
    );

export default router;

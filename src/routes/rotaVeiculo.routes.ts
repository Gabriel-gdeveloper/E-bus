
import { Router } from "express";

import {
  associarVeiculoRotaController,
  listarVeiculosDaRotaController,
  desvincularVeiculoRotaController
} from "../controllers/rotaVeiculo.controller";

const router = Router();

router.post("/:id/veiculos", associarVeiculoRotaController);
router.get("/:id/veiculos", listarVeiculosDaRotaController);

router.delete(
  "/:rotaId/veiculos/:veiculoId",
  desvincularVeiculoRotaController
);

export default router;

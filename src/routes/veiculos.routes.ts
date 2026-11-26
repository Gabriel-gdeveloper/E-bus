import { Router } from "express";
import { cadastrarVeiculoController, listarVeiculosController } from "../controllers/veiculo.controller";

const veiculosRoutes = Router();

veiculosRoutes.post (
    "/",
    cadastrarVeiculoController
)

veiculosRoutes.get(
    "/",
    listarVeiculosController
)

export default veiculosRoutes;
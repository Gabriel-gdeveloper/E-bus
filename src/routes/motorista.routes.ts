import { Router } from "express";
import { cadastrarMotoristaController, listarMotoristasController, associarVeiculoController } from "../controllers/motorista.controller";

const motoristaRoutes = Router();

motoristaRoutes.post(
    "/",
    cadastrarMotoristaController
);

motoristaRoutes.get(
    "/",
     listarMotoristasController
    );

motoristaRoutes.post(
    "/:id/veiculo",
     associarVeiculoController
    );

export default motoristaRoutes;

import { Router } from "express";
import { cadastrarMotoristaController,
          listarMotoristasController,
           associarVeiculoController,
            buscarVeiculoDoMotoristaController } from "../controllers/motorista.controller";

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

motoristaRoutes.get("/:id/veiculo", buscarVeiculoDoMotoristaController);

export default motoristaRoutes;

import { Router } from "express";
import { cadastrarMotoristaController,
          listarMotoristasController,
           associarVeiculoController,
            buscarVeiculoDoMotoristaController,
                desvincularVeiculoController } from "../controllers/motorista.controller";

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

motoristaRoutes.get(
    "/:id/veiculo",
     buscarVeiculoDoMotoristaController
    );

motoristaRoutes.delete(
  "/:id/veiculo",
  desvincularVeiculoController
);

export default motoristaRoutes;

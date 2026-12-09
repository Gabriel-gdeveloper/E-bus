import { Request, Response } from "express";

import {
  associarVeiculoRotaService,
  listarVeiculosDaRotaService,
  desvincularVeiculoRotaService
} from "../services/rota.service";

export async function associarVeiculoRotaController(
  req: Request,
  res: Response
) {
  const rotaId = Number(req.params.id);
  const veiculoId = Number(req.body.veiculo_id);

  const resultado = await associarVeiculoRotaService(
    rotaId,
    veiculoId
  );

  return res.status(200).json(resultado);
}

export async function listarVeiculosDaRotaController(
  req: Request,
  res: Response
) {
  const rotaId = Number(req.params.id);

  const veiculos = await listarVeiculosDaRotaService(rotaId);

  return res.status(200).json(veiculos);
}

export async function desvincularVeiculoRotaController(
  req: Request,
  res: Response
) {
  const rotaId = Number(req.params.rotaId);
  const veiculoId = Number(req.params.veiculoId);

  await desvincularVeiculoRotaService(rotaId, veiculoId);

  return res.status(200).json({
    mensagem: "Veículo desvinculado da rota com sucesso."
  });
}

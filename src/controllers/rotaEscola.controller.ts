import { Request, Response } from "express";

import {
  adicionarEscolaRotaService,
   listarEscolasDaRotaService,
    removerEscolaRotaService
} from "../services/rota.service";

export async function adicionarEscolaRotaController(
  req: Request,
  res: Response
) {
  const rotaId = Number(req.params.id);

  const resultado = await adicionarEscolaRotaService(
    rotaId,
    req.body
  );

  return res.status(201).json(resultado);
}

export async function listarEscolasDaRotaController(
  req: Request,
  res: Response
) {
  const rotaId = Number(req.params.id);

  const escolas = await listarEscolasDaRotaService(rotaId);

  return res.status(200).json(escolas);
}

export async function removerEscolaRotaController(
  req: Request,
  res: Response
) {
  const rotaId = Number(req.params.rotaId);
  const escolaId = Number(req.params.escolaId);

  await removerEscolaRotaService(rotaId, escolaId);

  return res.status(200).json({
    mensagem: "Escola removida da rota com sucesso."
  });
}

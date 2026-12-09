
import { Request, Response } from "express";
import {
  cadastrarRotaService,
    listarRotasService,
     buscarRotaPorIdService,
     atualizarRotaService,
      excluirRotaService
} from "../services/rota.service";

export async function cadastrarRotaController(req: Request, res: Response) {
  const rota = await cadastrarRotaService(req.body);
  return res.status(201).json(rota);
}

export async function listarRotasController(req: Request, res: Response) {
  const rotas = await listarRotasService();
  return res.status(200).json(rotas);
}

export async function buscarRotaPorIdController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const rota = await buscarRotaPorIdService(id);
  return res.status(200).json(rota);
}

export async function atualizarRotaController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const rota = await atualizarRotaService(id, req.body);
  return res.status(200).json(rota);
}

export async function excluirRotaController(req: Request, res: Response) {
  const id = Number(req.params.id);
  await excluirRotaService(id);

  return res.status(200).json({
    mensagem: "Rota excluída com sucesso."
  });
}


import { Request, Response } from "express";

import {
    cadastrarEscolaService,
     listarEscolasService,
      buscarEscolaPorIdService,
       atualizarEscolaService,
        excluirEscolaService
} from "../services/escola.service";

export async function cadastrarEscolaController(
    req: Request,
    res: Response
) {
    const escola = await cadastrarEscolaService(req.body);

    return res.status(201).json(escola);
}

export async function listarEscolasController(
    req: Request,
    res: Response
) {
    const escolas = await listarEscolasService();

    return res.status(200).json(escolas);
}

export async function buscarEscolaPorIdController(
    req: Request,
    res: Response
) {
    const id = Number(req.params.id);

    const escola = await buscarEscolaPorIdService(id);

    return res.status(200).json(escola);
}

export async function atualizarEscolaController(
    req: Request,
    res: Response
) {
    const id = Number(req.params.id);

    const escola = await atualizarEscolaService(id, req.body);

    return res.status(200).json(escola);
}

export async function excluirEscolaController(
    req: Request,
    res: Response
) {
    const id = Number(req.params.id);

    await excluirEscolaService(id);

    return res.status(200).json({
        message: "Escola excluída com sucesso."
    });
}

import { Request, Response } from "express";
import { cadastrarVeiculo, buscarVeiculos } from "../services/veiculo.service";
import { AppError } from "../utils/appError";

export async function cadastrarVeiculoController(
    req: Request,
    res: Response
) {
    const { placa, modelo, capacidade } = req.body ?? {};

    if (
        typeof placa !== "string" ||
        typeof modelo !== "string" ||
        typeof capacidade !== "number"
    ) {
        throw new AppError("Dados inválidos.", 400);
    }

    await cadastrarVeiculo({
        placa,
        modelo,
        capacidade
    });

    return res.status(201).json({
        message: "Veículo cadastrado com sucesso."
    });
}   

export async function listarVeiculosController(
    req: Request,
    res: Response
) {
    const veiculos = await buscarVeiculos();
    return res.status(200).json(veiculos);
}
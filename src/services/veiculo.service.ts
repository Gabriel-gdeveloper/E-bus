
import { criarVeiculo, listarVeiculos } from "../repositories/veiculo.repository";

import { AppError } from "../utils/appError";

interface CadastrarVeiculoInput {
    placa: string;
    modelo: string;
    capacidade: number;
}

export async function cadastrarVeiculo(
    data: CadastrarVeiculoInput
) {
    const placa = data.placa.trim().toUpperCase().replace(/-/g, "");

    const placaAntiga = /^[A-Z]{3}[0-9]{4}$/;
    const placaMercosul = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

    if (
        !placaAntiga.test(placa) &&
        !placaMercosul.test(placa)
    ) {
        throw new AppError("Placa inválida.", 400);
    }

    const modelo = data.modelo.trim();

    if (modelo.length === 0) {
        throw new AppError(
            "O modelo do veículo é obrigatório.", 400);
    }

    if (
        !Number.isInteger(data.capacidade) ||
        data.capacidade <= 0
    ) {
        throw new AppError("Capacidade inválida.", 400);
    }

    return await criarVeiculo({
        placa,
        modelo,
        capacidade: data.capacidade
    });
}

export async function buscarVeiculos() {
    return await listarVeiculos();
}

import { AppError } from "../utils/appError";
import { gerarHashSenha } from "../utils/senha";

import {
    criarMotorista,
     listarMotoristas,
      buscarMotoristaPorId,
       associarVeiculo,
        buscarVeiculoDoMotorista,
         desvincularVeiculo
} from "../repositories/motorista.repository"

import { buscarVeiculoPorId } from "../repositories/veiculo.repository";

interface CadastrarMotoristaInput {
    name: string;
    email: string;
    password: string;
    identificacao: string;
    telefone?: string;
}

export async function cadastrarMotorista(
    data: CadastrarMotoristaInput
) {
    if (data.name.trim().length === 0) {
        throw new AppError("O nome do motorista é obrigatório.", 400);
    }

    const email = data.email.trim().toLowerCase();
    if (!email.includes("@") || !email.includes(".")) {
        throw new AppError("E-mail inválido.", 400);
    }

    if (data.password.length < 8) {
        throw new AppError("A senha deve ter pelo menos 8 caracteres.", 400);
    }

    if (data.identificacao.trim().length === 0) {
        throw new AppError("A identificação do motorista é obrigatória.", 400);
    }

    const passwordHash = await gerarHashSenha(data.password);

    return await criarMotorista({
        name: data.name.trim(),
        email: email,
        passwordHash: passwordHash,
        identificacao: data.identificacao.trim(),
        ...(data.telefone !== undefined
            ? { telefone: data.telefone }
            : {})
    });
}
export async function buscarMotoristas() {
    const motoristas = await listarMotoristas();
    return motoristas;
}

export async function associarVeiculoService(
    motoristaId: number,
    veiculoId: number
) {
    if (
        !Number.isInteger(motoristaId) ||
        motoristaId <= 0 ||
        !Number.isInteger(veiculoId) ||
        veiculoId <= 0
    ) {
        throw new AppError("IDs inválidos.", 400);
    }

    const motorista = await buscarMotoristaPorId(motoristaId);

    if (!motorista) {
        throw new AppError("Motorista não encontrado.", 404);
    }

    const veiculo = await buscarVeiculoPorId(veiculoId);

    if (!veiculo) {
        throw new AppError("Veículo não encontrado.", 404);
    }

    if (motorista.veiculo_id !== null) {
        throw new AppError(
            "Este motorista já possui um veículo associado.",
            409
        );
    }

    if (veiculo.motorista !== null) {
        throw new AppError(
            "Este veículo já está associado a um motorista.",
            409
        );
    }

    const resultado = await associarVeiculo(
        motoristaId,
        veiculoId
    );

    if (resultado.count === 0) {
        throw new AppError(
            "Não foi possível associar o veículo ao motorista.",
            409
        );
    }

    return resultado;
}

export async function buscarVeiculoDoMotoristaService(
    motoristaId: number
) {
    if (!Number.isInteger(motoristaId) || motoristaId <= 0) {
        throw new AppError("ID do motorista inválido.", 400);
    }

    const motorista = await buscarVeiculoDoMotorista(motoristaId);

    if (!motorista) {
        throw new AppError("Motorista não encontrado.", 404);
    }

    return motorista;
}

export async function desvincularVeiculoService(motoristaId: number) {
  if (!Number.isInteger(motoristaId) || motoristaId <= 0) {
    throw new AppError("ID do motorista inválido.", 400);
  }

  const motorista = await buscarMotoristaPorId(motoristaId);

  if (!motorista) {
    throw new AppError("Motorista não encontrado.", 404);
  }

  if (motorista.veiculo_id === null) {
    throw new AppError("Este motorista não possui veículo associado.", 409);
  }

  const resultado = await desvincularVeiculo(motoristaId);

  if (resultado.count === 0) {
    throw new AppError("Não foi possível desvincular o veículo.", 409);
  }

  return resultado;
}
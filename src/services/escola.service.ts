import { AppError } from "../utils/appError";

import {
  criarEscola,
   listarEscolas,
    buscarEscolaPorId,
     buscarCidadeDaEscola,
      atualizarEscola,
       excluirEscola
} from "../repositories/escola.repository";

interface CriarEscolaData {
  identificacao: string;
  nome: string;
  endereco: string;
  cidade_id: number;
}

interface AtualizarEscolaData {
  identificacao?: string;
  nome?: string;
  endereco?: string;
  cidade_id?: number;
}

export async function cadastrarEscolaService(data: CriarEscolaData) {
  const identificacao = data.identificacao?.trim();
  const nome = data.nome?.trim();
  const endereco = data.endereco?.trim();

  if (!identificacao || !nome || !endereco) {
    throw new AppError("Preencha todos os campos obrigatórios.", 400);
  }

  if (!Number.isInteger(data.cidade_id) || data.cidade_id <= 0) {
    throw new AppError("ID da cidade inválido.", 400);
  }

  const cidade = await buscarCidadeDaEscola(data.cidade_id);

  if (!cidade) {
    throw new AppError("Cidade não encontrada.", 404);
  }

  return await criarEscola({
    identificacao,
    nome,
    endereco,
    cidade_id: data.cidade_id
  });
}

export async function listarEscolasService() {
  return await listarEscolas();
}

export async function buscarEscolaPorIdService(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da escola inválido.", 400);
  }

  const escola = await buscarEscolaPorId(id);

  if (!escola) {
    throw new AppError("Escola não encontrada.", 404);
  }

  return escola;
}

export async function atualizarEscolaService(
  id: number,
  data: AtualizarEscolaData
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da escola inválido.", 400);
  }

  const escola = await buscarEscolaPorId(id);

  if (!escola) {
    throw new AppError("Escola não encontrada.", 404);
  }

  const dadosAtualizados: AtualizarEscolaData = {};

  if (data.identificacao !== undefined) {
    if (typeof data.identificacao !== "string" || !data.identificacao.trim()) {
      throw new AppError("Identificação inválida.", 400);
    }

    dadosAtualizados.identificacao = data.identificacao.trim();
  }

  if (data.nome !== undefined) {
    if (typeof data.nome !== "string" || !data.nome.trim()) {
      throw new AppError("Nome inválido.", 400);
    }

    dadosAtualizados.nome = data.nome.trim();
  }

  if (data.endereco !== undefined) {
    if (typeof data.endereco !== "string" || !data.endereco.trim()) {
      throw new AppError("Endereço inválido.", 400);
    }

    dadosAtualizados.endereco = data.endereco.trim();
  }

  if (data.cidade_id !== undefined) {
    if (!Number.isInteger(data.cidade_id) || data.cidade_id <= 0) {
      throw new AppError("ID da cidade inválido.", 400);
    }

    const cidade = await buscarCidadeDaEscola(data.cidade_id);

    if (!cidade) {
      throw new AppError("Cidade não encontrada.", 404);
    }

    dadosAtualizados.cidade_id = data.cidade_id;
  }

  return await atualizarEscola(id, dadosAtualizados);
}

export async function excluirEscolaService(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da escola inválido.", 400);
  }

  const escola = await buscarEscolaPorId(id);

  if (!escola) {
    throw new AppError("Escola não encontrada.", 404);
  }

  return await excluirEscola(id);
}

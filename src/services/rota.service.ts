import { AppError } from "../utils/appError";

import {
  criarRota,
   listarRotas,
    buscarRotaPorId,
     cidadeExiste,
      atualizarRota,
       excluirRota,
       veiculoExiste,
        associarVeiculoRota,
         listarVeiculosDaRota,
          desvincularVeiculoRota,
          buscarCidadeDaRota,
           buscarCidadeDaEscola,
            buscarParada,
             buscarOrdemParada,
             criarParada,
              listarEscolasDaRota,
               removerParada
} from "../repositories/rota.repository";

interface CriarRotaData {
  origem: string;
  destino: string;
  distancia_km?: number | null;
  cidade_id: number;
}

interface AtualizarRotaData {
  origem?: string;
  destino?: string;

  distancia_km?: number | null;
  cidade_id?: number;
}

export async function cadastrarRotaService(data: CriarRotaData) {
  const origem = data.origem?.trim();
  const destino = data.destino?.trim();
  const cidade_id = data.cidade_id;

  if (!origem || !destino) {
    throw new AppError("Origem e destino são obrigatórios.", 400);
  }

  if (!Number.isInteger(cidade_id) || cidade_id <= 0) {
    throw new AppError("ID da cidade inválido.", 400);
  }

  if (
    data.distancia_km !== undefined &&
    data.distancia_km !== null &&
    (!Number.isFinite(data.distancia_km) || data.distancia_km <= 0)
  ) {
    throw new AppError("Distância inválida.", 400);
  }

  const cidade = await cidadeExiste(cidade_id);

  if (!cidade) {
    throw new AppError("Cidade não encontrada.", 404);
  }

  return await criarRota({
    origem,
    destino,
    distancia_km: data.distancia_km ?? null,
    cidade_id
  });
}

export async function listarRotasService() {
  return await listarRotas();
}

export async function buscarRotaPorIdService(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  const rota = await buscarRotaPorId(id);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  return rota;
}

export async function atualizarRotaService(
  id: number,
  data: AtualizarRotaData
) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  const rota = await buscarRotaPorId(id);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  const dadosAtualizados: AtualizarRotaData = {};

  if (data.origem !== undefined) {
    const origem = data.origem.trim();

    if (!origem) {
      throw new AppError("Origem inválida.", 400);
    }

    dadosAtualizados.origem = origem;
  }

  if (data.destino !== undefined) {
    const destino = data.destino.trim();

    if (!destino) {
      throw new AppError("Destino inválido.", 400);
    }

    dadosAtualizados.destino = destino;
  }

  if (data.distancia_km !== undefined) {
    if (
      data.distancia_km !== null &&
      (!Number.isFinite(data.distancia_km) || data.distancia_km <= 0)
    ) {
      throw new AppError("Distância inválida.", 400);
    }

    dadosAtualizados.distancia_km = data.distancia_km;
  }

  if (data.cidade_id !== undefined) {
    if (!Number.isInteger(data.cidade_id) || data.cidade_id <= 0) {
      throw new AppError("ID da cidade inválido.", 400);
    }

    const cidade = await cidadeExiste(data.cidade_id);

    if (!cidade) {
      throw new AppError("Cidade não encontrada.", 404);
    }

    dadosAtualizados.cidade_id = data.cidade_id;
  }

  if (Object.keys(dadosAtualizados).length === 0) {
    throw new AppError("Informe pelo menos um campo para atualizar.", 400);
  }

  return await atualizarRota(id, dadosAtualizados);
}

export async function excluirRotaService(id: number) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  const rota = await buscarRotaPorId(id);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  await excluirRota(id);
}


export async function associarVeiculoRotaService(
  rotaId: number,
  veiculoId: number
) {
  if (!Number.isInteger(rotaId) || rotaId <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  if (!Number.isInteger(veiculoId) || veiculoId <= 0) {
    throw new AppError("ID do veículo inválido.", 400);
  }

  const rota = await buscarRotaPorId(rotaId);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  const veiculo = await veiculoExiste(veiculoId);

  if (!veiculo) {
    throw new AppError("Veículo não encontrado.", 404);
  }

  const jaAssociado = rota.veiculos.some(
    (veiculo) => veiculo.id === veiculoId
  );

  if (jaAssociado) {
    throw new AppError("Veículo já associado a esta rota.", 409);
  }

  return await associarVeiculoRota(rotaId, veiculoId);
}

export async function listarVeiculosDaRotaService(rotaId: number) {
  if (!Number.isInteger(rotaId) || rotaId <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  const rota = await buscarRotaPorId(rotaId);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  return await listarVeiculosDaRota(rotaId);
}

export async function desvincularVeiculoRotaService(
  rotaId: number,
  veiculoId: number
) {
  if (!Number.isInteger(rotaId) || rotaId <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  if (!Number.isInteger(veiculoId) || veiculoId <= 0) {
    throw new AppError("ID do veículo inválido.", 400);
  }

  const rota = await buscarRotaPorId(rotaId);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  const associado = rota.veiculos.some(
    (veiculo) => veiculo.id === veiculoId
  );

  if (!associado) {
    throw new AppError("Veículo não está associado a esta rota.", 404);
  }

  await desvincularVeiculoRota(rotaId, veiculoId);
}


export async function adicionarEscolaRotaService(
  rotaId: number,
  data: { escola_id: number; ordem: number }
) {
  const escolaId = data.escola_id;
  const ordem = data.ordem;

  if (!Number.isInteger(rotaId) || rotaId <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  if (!Number.isInteger(escolaId) || escolaId <= 0) {
    throw new AppError("ID da escola inválido.", 400);
  }

  if (!Number.isInteger(ordem) || ordem <= 0) {
    throw new AppError("A ordem da parada deve ser um número inteiro positivo.", 400);
  }

  const rota = await buscarCidadeDaRota(rotaId);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  const escola = await buscarCidadeDaEscola(escolaId);

  if (!escola) {
    throw new AppError("Escola não encontrada.", 404);
  }

  if (rota.cidade_id !== escola.cidade_id) {
    throw new AppError("A escola e a rota devem pertencer à mesma cidade.", 400);
  }

  const paradaExistente = await buscarParada(rotaId, escolaId);

  if (paradaExistente) {
    throw new AppError("Esta escola já está cadastrada nesta rota.", 409);
  }

  const ordemExistente = await buscarOrdemParada(rotaId, ordem);

  if (ordemExistente) {
    throw new AppError("Já existe uma escola cadastrada nesta posição da rota.", 409);
  }

  return await criarParada(rotaId, escolaId, ordem);
}

export async function listarEscolasDaRotaService(rotaId: number) {
  if (!Number.isInteger(rotaId) || rotaId <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  const rota = await buscarCidadeDaRota(rotaId);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  return await listarEscolasDaRota(rotaId);
}

export async function removerEscolaRotaService(
  rotaId: number,
  escolaId: number
) {
  if (!Number.isInteger(rotaId) || rotaId <= 0) {
    throw new AppError("ID da rota inválido.", 400);
  }

  if (!Number.isInteger(escolaId) || escolaId <= 0) {
    throw new AppError("ID da escola inválido.", 400);
  }

  const rota = await buscarCidadeDaRota(rotaId);

  if (!rota) {
    throw new AppError("Rota não encontrada.", 404);
  }

  const resultado = await removerParada(rotaId, escolaId);

  if (resultado.count === 0) {
    throw new AppError("Esta escola não está associada à rota.", 404);
  }
}


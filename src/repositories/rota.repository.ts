import { prisma } from "../lib/prisma";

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

export async function criarRota(data: CriarRotaData) {
  return await prisma.rota.create({
    data,
    select: {
      id: true,
      origem: true,
      destino: true,
      distancia_km: true,
      cidade: {
        select: {
          id: true,
          nome: true,
          uf: true
        }
      }
    }
  });
}

export async function listarRotas() {
  return await prisma.rota.findMany({
    select: {
      id: true,
      origem: true,
      destino: true,
      distancia_km: true,
      cidade: {
        select: {
          id: true,
          nome: true,
          uf: true
        }
      }
    },
    orderBy: {
      id: "asc"
    }
  });
}

export async function buscarRotaPorId(id: number) {
  return await prisma.rota.findUnique({
    where: { id },
    select: {
      id: true,
      origem: true,
      destino: true,
      distancia_km: true,
      cidade: {
        select: {
          id: true,
          nome: true,
          uf: true
        }
      },
      veiculos: {
        select: {
          id: true,
          placa: true,
          modelo: true,
          capacidade: true
        }
      },
      escolas: {
        select: {
          ordem: true,
          escola: {
            select: {
              id: true,
              identificacao: true,
              nome: true,
              endereco: true
            }
          }
        },
        orderBy: {
          ordem: "asc"
        }
      }
    }
  });
}

export async function cidadeExiste(id: number) {
  return await prisma.cidade.findUnique({
    where: { id },
    select: { id: true }
  });
}

export async function atualizarRota(
  id: number,
  data: AtualizarRotaData
) {
  return await prisma.rota.update({
    where: { id },
    data,
    select: {
      id: true,
      origem: true,
      destino: true,
      distancia_km: true,
      cidade: {
        select: {
          id: true,
          nome: true,
          uf: true
        }
      }
    }
  });
}

export async function excluirRota(id: number) {
  return await prisma.$transaction(async (tx) => {
    await tx.rotaEscola.deleteMany({
      where: { rota_id: id }
    });

    return await tx.rota.delete({
      where: { id }
    });
  });
}


export async function veiculoExiste(id: number) {
  return await prisma.veiculo.findUnique({
    where: { id },
    select: { id: true }
  });
}

export async function associarVeiculoRota(
  rotaId: number,
  veiculoId: number
) {
  return await prisma.rota.update({
    where: { id: rotaId },
    data: {
      veiculos: {
        connect: { id: veiculoId }
      }
    },
    select: {
      id: true,
      veiculos: {
        select: {
          id: true,
          placa: true,
          modelo: true,
          capacidade: true
        }
      }
    }
  });
}

export async function listarVeiculosDaRota(rotaId: number) {
  return await prisma.veiculo.findMany({
    where: {
      rotas: {
        some: { id: rotaId }
      }
    },
    select: {
      id: true,
      placa: true,
      modelo: true,
      capacidade: true
    }
  });
}

export async function desvincularVeiculoRota(
  rotaId: number,
  veiculoId: number
) {
  return await prisma.rota.update({
    where: { id: rotaId },
    data: {
      veiculos: {
        disconnect: { id: veiculoId }
      }
    }
  });
}


export async function buscarCidadeDaRota(id: number) {
  return await prisma.rota.findUnique({
    where: { id },
    select: {
      id: true,
      cidade_id: true
    }
  });
}

export async function buscarCidadeDaEscola(id: number) {
  return await prisma.escola.findUnique({
    where: { id },
    select: {
      id: true,
      cidade_id: true
    }
  });
}

export async function buscarParada(
  rota_id: number,
  escola_id: number
) {
  return await prisma.rotaEscola.findFirst({
    where: { rota_id, escola_id }
  });
}

export async function buscarOrdemParada(
  rota_id: number,
  ordem: number
) {
  return await prisma.rotaEscola.findFirst({
    where: { rota_id, ordem }
  });
}

export async function criarParada(
  rota_id: number,
  escola_id: number,
  ordem: number
) {
  return await prisma.rotaEscola.create({
    data: {
      rota_id,
      escola_id,
      ordem
    },
    select: {
      rota_id: true,
      escola_id: true,
      ordem: true,
      escola: {
        select: {
          nome: true,
          endereco: true
        }
      }
    }
  });
}

export async function listarEscolasDaRota(rota_id: number) {
  return await prisma.rotaEscola.findMany({
    where: { rota_id },
    select: {
      ordem: true,
      escola: {
        select: {
          id: true,
          identificacao: true,
          nome: true,
          endereco: true,
          cidade: {
            select: {
              nome: true,
              uf: true
            }
          }
        }
      }
    },
    orderBy: {
      ordem: "asc"
    }
  });
}

export async function removerParada(
  rota_id: number,
  escola_id: number
) {
  return await prisma.rotaEscola.deleteMany({
    where: {
      rota_id,
      escola_id
    }
  });
}

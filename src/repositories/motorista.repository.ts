import { prisma } from "../lib/prisma";


interface CriarMotoristaData {
    name: string;
    email: string;
    passwordHash: string;
    identificacao: string;
    telefone?: string;
}
export async function criarMotorista(data: CriarMotoristaData) {
    return await prisma.pessoa.create({
        data: {
            name: data.name,
            email: data.email,
            password: data.passwordHash,
            tipo: "MOTORISTA",
            motorista: {
                create: {
                    identificacao: data.identificacao,
                    telefone: data.telefone ?? null
                }
            }
        }
    });
}
export async function listarMotoristas() {
    return await prisma.motorista.findMany({
        select: {
            id: true,
            identificacao: true,
            telefone: true,
            pessoa: {
                select: {
                    name: true,
                    email: true
                }
            }
        }
    });
}

export async function buscarMotoristaPorId(id: number) {
    return await prisma.motorista.findUnique({
        where: {
            id
        },
        select: {
            id: true,
            veiculo_id: true
        }
    });
}

export async function associarVeiculo(
    motoristaId: number,
    veiculoId: number
) {
    return await prisma.motorista.updateMany({
        where: {
            id: motoristaId,
            veiculo_id: null
        },
        data: {
            veiculo_id: veiculoId
        }
    });
}

export async function buscarVeiculoDoMotorista(motoristaId: number) {
    return await prisma.motorista.findUnique({
        where: {
            id: motoristaId
        },
        select: {
            id: true,
            identificacao: true,
            veiculo: {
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

export async function desvincularVeiculo(motoristaId: number) {
  return await prisma.motorista.updateMany({
    where: {
      id: motoristaId,
      veiculo_id: { not: null }
    },
    data: {
      veiculo_id: null
    }
  });
}
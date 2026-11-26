import { prisma } from "../lib/prisma";

interface CriarVeiculoData {
    placa: string;
    modelo: string;
    capacidade: number;
}

export async function criarVeiculo(data: CriarVeiculoData) {
    return await prisma.veiculo.create({
        data: {
            placa: data.placa,
            modelo: data.modelo,
            capacidade: data.capacidade
        }
    });
}

export async function listarVeiculos() {
    return await prisma.veiculo.findMany({
        select: {
            id: true,
            placa: true,
            modelo: true,
            capacidade: true
        },
        orderBy: {
            placa: "asc"
        }
    });
}

export async function buscarVeiculoPorId(id: number) {
    return await prisma.veiculo.findUnique({
        where: {
            id
        },
        select: {
            id: true,
            motorista: {
                select: {
                    id: true
                }
            }
        }
    });
}
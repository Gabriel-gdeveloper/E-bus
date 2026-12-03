import { prisma } from "../lib/prisma";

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

export async function criarEscola(data: CriarEscolaData) {
  return await prisma.escola.create({
    data
  });
}

export async function listarEscolas() {
  return await prisma.escola.findMany({
    select: {
      id: true,
      identificacao: true,
      nome: true,
      endereco: true,
      cidade: {
        select: {
          id: true,
          nome: true,
          uf: true
        }
      }
    },
    orderBy: {
      nome: "asc"
    }
  });
}

export async function buscarEscolaPorId(id: number) {
  return await prisma.escola.findUnique({
    where: { id },
    select: {
      id: true,
      identificacao: true,
      nome: true,
      endereco: true,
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

export async function buscarCidadeDaEscola(cidadeId: number) {
  return await prisma.cidade.findUnique({
    where: { id: cidadeId },
    select: { id: true }
  });
}

export async function atualizarEscola(
  id: number,
  data: AtualizarEscolaData
) {
  return await prisma.escola.update({
    where: { id },
    data
  });
}

export async function excluirEscola(id: number) {
  return await prisma.escola.delete({
    where: { id }
  });
}
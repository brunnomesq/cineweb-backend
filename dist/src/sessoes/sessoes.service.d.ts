import { PrismaService } from '../prisma/prisma.service';
import { CreateSessoeDto } from './dto/create-sessoe.dto';
import { UpdateSessoeDto } from './dto/update-sessoe.dto';
export declare class SessoesService {
    private prisma;
    constructor(prisma: PrismaService);
    private verificarConflito;
    create(dto: CreateSessoeDto): Promise<{
        filme: {
            genero: {
                nome: string;
                id: number;
            };
        } & {
            id: number;
            titulo: string;
            sinopse: string | null;
            classificacaoEtaria: string;
            duracao: number;
            generoId: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        horarioInicio: Date;
        valorIngresso: number;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        filme: {
            genero: {
                nome: string;
                id: number;
            };
        } & {
            id: number;
            titulo: string;
            sinopse: string | null;
            classificacaoEtaria: string;
            duracao: number;
            generoId: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        horarioInicio: Date;
        valorIngresso: number;
    })[]>;
    findOne(id: number): Promise<{
        filme: {
            genero: {
                nome: string;
                id: number;
            };
        } & {
            id: number;
            titulo: string;
            sinopse: string | null;
            classificacaoEtaria: string;
            duracao: number;
            generoId: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
        ingressos: {
            id: number;
            sessaoId: number;
            tipo: string;
            valorPago: number;
        }[];
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        horarioInicio: Date;
        valorIngresso: number;
    }>;
    update(id: number, dto: UpdateSessoeDto): Promise<{
        filme: {
            genero: {
                nome: string;
                id: number;
            };
        } & {
            id: number;
            titulo: string;
            sinopse: string | null;
            classificacaoEtaria: string;
            duracao: number;
            generoId: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        horarioInicio: Date;
        valorIngresso: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        filmeId: number;
        salaId: number;
        horarioInicio: Date;
        valorIngresso: number;
    }>;
}

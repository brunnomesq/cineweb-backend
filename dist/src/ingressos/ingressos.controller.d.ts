import { IngressosService } from './ingressos.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
export declare class IngressosController {
    private readonly ingressosService;
    constructor(ingressosService: IngressosService);
    create(dto: CreateIngressoDto): Promise<{
        sessao: {
            filme: {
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
        };
    } & {
        id: number;
        sessaoId: number;
        tipo: string;
        valorPago: number;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        sessao: {
            filme: {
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
        };
    } & {
        id: number;
        sessaoId: number;
        tipo: string;
        valorPago: number;
    })[]>;
    findOne(id: number): Promise<{
        sessao: {
            filme: {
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
        };
    } & {
        id: number;
        sessaoId: number;
        tipo: string;
        valorPago: number;
    }>;
}

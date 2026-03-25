import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
export declare class PedidosService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreatePedidoDto): Promise<{
        ingressos: ({
            ingresso: {
                sessao: {
                    filme: {
                        id: number;
                        titulo: string;
                        sinopse: string | null;
                        classificacaoEtaria: string;
                        duracao: number;
                        generoId: number;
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
            };
        } & {
            ingressoId: number;
            pedidoId: number;
        })[];
        lanches: ({
            lancheCombo: {
                nome: string;
                id: number;
                descricao: string | null;
                preco: number;
            };
        } & {
            lancheComboId: number;
            pedidoId: number;
        })[];
    } & {
        id: number;
        dataHora: Date;
        valorTotal: number;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        ingressos: ({
            ingresso: {
                sessao: {
                    filme: {
                        id: number;
                        titulo: string;
                        sinopse: string | null;
                        classificacaoEtaria: string;
                        duracao: number;
                        generoId: number;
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
            };
        } & {
            ingressoId: number;
            pedidoId: number;
        })[];
        lanches: ({
            lancheCombo: {
                nome: string;
                id: number;
                descricao: string | null;
                preco: number;
            };
        } & {
            lancheComboId: number;
            pedidoId: number;
        })[];
    } & {
        id: number;
        dataHora: Date;
        valorTotal: number;
    })[]>;
    findOne(id: number): Promise<{
        ingressos: ({
            ingresso: {
                sessao: {
                    filme: {
                        id: number;
                        titulo: string;
                        sinopse: string | null;
                        classificacaoEtaria: string;
                        duracao: number;
                        generoId: number;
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
            };
        } & {
            ingressoId: number;
            pedidoId: number;
        })[];
        lanches: ({
            lancheCombo: {
                nome: string;
                id: number;
                descricao: string | null;
                preco: number;
            };
        } & {
            lancheComboId: number;
            pedidoId: number;
        })[];
    } & {
        id: number;
        dataHora: Date;
        valorTotal: number;
    }>;
}

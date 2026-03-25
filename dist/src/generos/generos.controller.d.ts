import { GenerosService } from './generos.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';
export declare class GenerosController {
    private readonly generosService;
    constructor(generosService: GenerosService);
    create(dto: CreateGeneroDto): Promise<{
        nome: string;
        id: number;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        filmes: {
            id: number;
            titulo: string;
            sinopse: string | null;
            classificacaoEtaria: string;
            duracao: number;
            generoId: number;
        }[];
    } & {
        nome: string;
        id: number;
    })[]>;
    findOne(id: number): Promise<{
        filmes: {
            id: number;
            titulo: string;
            sinopse: string | null;
            classificacaoEtaria: string;
            duracao: number;
            generoId: number;
        }[];
    } & {
        nome: string;
        id: number;
    }>;
    update(id: number, dto: UpdateGeneroDto): Promise<{
        nome: string;
        id: number;
    }>;
    remove(id: number): Promise<{
        nome: string;
        id: number;
    }>;
}

import { FilmesService } from './filmes.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
export declare class FilmesController {
    private readonly filmesService;
    constructor(filmesService: FilmesService);
    create(dto: CreateFilmeDto): import("../generated/prisma/models").Prisma__FilmeClient<{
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
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<({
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
    })[]>;
    findOne(id: number): Promise<{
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
    }>;
    update(id: number, dto: UpdateFilmeDto): Promise<{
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
    }>;
    remove(id: number): Promise<{
        id: number;
        titulo: string;
        sinopse: string | null;
        classificacaoEtaria: string;
        duracao: number;
        generoId: number;
    }>;
}

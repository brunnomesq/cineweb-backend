import { LancheCombosService } from './lanche-combos.service';
import { CreateLancheComboDto } from './dto/create-lanche-combo.dto';
import { UpdateLancheComboDto } from './dto/update-lanche-combo.dto';
export declare class LancheCombosController {
    private readonly lancheCombosService;
    constructor(lancheCombosService: LancheCombosService);
    create(dto: CreateLancheComboDto): import("../generated/prisma/models").Prisma__LancheComboClient<{
        nome: string;
        id: number;
        descricao: string | null;
        preco: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        nome: string;
        id: number;
        descricao: string | null;
        preco: number;
    }[]>;
    findOne(id: number): Promise<{
        nome: string;
        id: number;
        descricao: string | null;
        preco: number;
    }>;
    update(id: number, dto: UpdateLancheComboDto): Promise<{
        nome: string;
        id: number;
        descricao: string | null;
        preco: number;
    }>;
    remove(id: number): Promise<{
        nome: string;
        id: number;
        descricao: string | null;
        preco: number;
    }>;
}

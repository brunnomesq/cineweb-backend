import { PrismaService } from '../prisma/prisma.service';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
export declare class SalasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateSalaDto): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
    findAll(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        numero: number;
        capacidade: number;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
    update(id: number, dto: UpdateSalaDto): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
}

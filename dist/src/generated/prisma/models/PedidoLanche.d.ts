import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PedidoLancheModel = runtime.Types.Result.DefaultSelection<Prisma.$PedidoLanchePayload>;
export type AggregatePedidoLanche = {
    _count: PedidoLancheCountAggregateOutputType | null;
    _avg: PedidoLancheAvgAggregateOutputType | null;
    _sum: PedidoLancheSumAggregateOutputType | null;
    _min: PedidoLancheMinAggregateOutputType | null;
    _max: PedidoLancheMaxAggregateOutputType | null;
};
export type PedidoLancheAvgAggregateOutputType = {
    pedidoId: number | null;
    lancheComboId: number | null;
};
export type PedidoLancheSumAggregateOutputType = {
    pedidoId: number | null;
    lancheComboId: number | null;
};
export type PedidoLancheMinAggregateOutputType = {
    pedidoId: number | null;
    lancheComboId: number | null;
};
export type PedidoLancheMaxAggregateOutputType = {
    pedidoId: number | null;
    lancheComboId: number | null;
};
export type PedidoLancheCountAggregateOutputType = {
    pedidoId: number;
    lancheComboId: number;
    _all: number;
};
export type PedidoLancheAvgAggregateInputType = {
    pedidoId?: true;
    lancheComboId?: true;
};
export type PedidoLancheSumAggregateInputType = {
    pedidoId?: true;
    lancheComboId?: true;
};
export type PedidoLancheMinAggregateInputType = {
    pedidoId?: true;
    lancheComboId?: true;
};
export type PedidoLancheMaxAggregateInputType = {
    pedidoId?: true;
    lancheComboId?: true;
};
export type PedidoLancheCountAggregateInputType = {
    pedidoId?: true;
    lancheComboId?: true;
    _all?: true;
};
export type PedidoLancheAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PedidoLancheWhereInput;
    orderBy?: Prisma.PedidoLancheOrderByWithRelationInput | Prisma.PedidoLancheOrderByWithRelationInput[];
    cursor?: Prisma.PedidoLancheWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PedidoLancheCountAggregateInputType;
    _avg?: PedidoLancheAvgAggregateInputType;
    _sum?: PedidoLancheSumAggregateInputType;
    _min?: PedidoLancheMinAggregateInputType;
    _max?: PedidoLancheMaxAggregateInputType;
};
export type GetPedidoLancheAggregateType<T extends PedidoLancheAggregateArgs> = {
    [P in keyof T & keyof AggregatePedidoLanche]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePedidoLanche[P]> : Prisma.GetScalarType<T[P], AggregatePedidoLanche[P]>;
};
export type PedidoLancheGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PedidoLancheWhereInput;
    orderBy?: Prisma.PedidoLancheOrderByWithAggregationInput | Prisma.PedidoLancheOrderByWithAggregationInput[];
    by: Prisma.PedidoLancheScalarFieldEnum[] | Prisma.PedidoLancheScalarFieldEnum;
    having?: Prisma.PedidoLancheScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PedidoLancheCountAggregateInputType | true;
    _avg?: PedidoLancheAvgAggregateInputType;
    _sum?: PedidoLancheSumAggregateInputType;
    _min?: PedidoLancheMinAggregateInputType;
    _max?: PedidoLancheMaxAggregateInputType;
};
export type PedidoLancheGroupByOutputType = {
    pedidoId: number;
    lancheComboId: number;
    _count: PedidoLancheCountAggregateOutputType | null;
    _avg: PedidoLancheAvgAggregateOutputType | null;
    _sum: PedidoLancheSumAggregateOutputType | null;
    _min: PedidoLancheMinAggregateOutputType | null;
    _max: PedidoLancheMaxAggregateOutputType | null;
};
type GetPedidoLancheGroupByPayload<T extends PedidoLancheGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PedidoLancheGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PedidoLancheGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PedidoLancheGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PedidoLancheGroupByOutputType[P]>;
}>>;
export type PedidoLancheWhereInput = {
    AND?: Prisma.PedidoLancheWhereInput | Prisma.PedidoLancheWhereInput[];
    OR?: Prisma.PedidoLancheWhereInput[];
    NOT?: Prisma.PedidoLancheWhereInput | Prisma.PedidoLancheWhereInput[];
    pedidoId?: Prisma.IntFilter<"PedidoLanche"> | number;
    lancheComboId?: Prisma.IntFilter<"PedidoLanche"> | number;
    pedido?: Prisma.XOR<Prisma.PedidoScalarRelationFilter, Prisma.PedidoWhereInput>;
    lancheCombo?: Prisma.XOR<Prisma.LancheComboScalarRelationFilter, Prisma.LancheComboWhereInput>;
};
export type PedidoLancheOrderByWithRelationInput = {
    pedidoId?: Prisma.SortOrder;
    lancheComboId?: Prisma.SortOrder;
    pedido?: Prisma.PedidoOrderByWithRelationInput;
    lancheCombo?: Prisma.LancheComboOrderByWithRelationInput;
};
export type PedidoLancheWhereUniqueInput = Prisma.AtLeast<{
    pedidoId_lancheComboId?: Prisma.PedidoLanchePedidoIdLancheComboIdCompoundUniqueInput;
    AND?: Prisma.PedidoLancheWhereInput | Prisma.PedidoLancheWhereInput[];
    OR?: Prisma.PedidoLancheWhereInput[];
    NOT?: Prisma.PedidoLancheWhereInput | Prisma.PedidoLancheWhereInput[];
    pedidoId?: Prisma.IntFilter<"PedidoLanche"> | number;
    lancheComboId?: Prisma.IntFilter<"PedidoLanche"> | number;
    pedido?: Prisma.XOR<Prisma.PedidoScalarRelationFilter, Prisma.PedidoWhereInput>;
    lancheCombo?: Prisma.XOR<Prisma.LancheComboScalarRelationFilter, Prisma.LancheComboWhereInput>;
}, "pedidoId_lancheComboId">;
export type PedidoLancheOrderByWithAggregationInput = {
    pedidoId?: Prisma.SortOrder;
    lancheComboId?: Prisma.SortOrder;
    _count?: Prisma.PedidoLancheCountOrderByAggregateInput;
    _avg?: Prisma.PedidoLancheAvgOrderByAggregateInput;
    _max?: Prisma.PedidoLancheMaxOrderByAggregateInput;
    _min?: Prisma.PedidoLancheMinOrderByAggregateInput;
    _sum?: Prisma.PedidoLancheSumOrderByAggregateInput;
};
export type PedidoLancheScalarWhereWithAggregatesInput = {
    AND?: Prisma.PedidoLancheScalarWhereWithAggregatesInput | Prisma.PedidoLancheScalarWhereWithAggregatesInput[];
    OR?: Prisma.PedidoLancheScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PedidoLancheScalarWhereWithAggregatesInput | Prisma.PedidoLancheScalarWhereWithAggregatesInput[];
    pedidoId?: Prisma.IntWithAggregatesFilter<"PedidoLanche"> | number;
    lancheComboId?: Prisma.IntWithAggregatesFilter<"PedidoLanche"> | number;
};
export type PedidoLancheCreateInput = {
    pedido: Prisma.PedidoCreateNestedOneWithoutLanchesInput;
    lancheCombo: Prisma.LancheComboCreateNestedOneWithoutPedidosInput;
};
export type PedidoLancheUncheckedCreateInput = {
    pedidoId: number;
    lancheComboId: number;
};
export type PedidoLancheUpdateInput = {
    pedido?: Prisma.PedidoUpdateOneRequiredWithoutLanchesNestedInput;
    lancheCombo?: Prisma.LancheComboUpdateOneRequiredWithoutPedidosNestedInput;
};
export type PedidoLancheUncheckedUpdateInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
    lancheComboId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoLancheCreateManyInput = {
    pedidoId: number;
    lancheComboId: number;
};
export type PedidoLancheUpdateManyMutationInput = {};
export type PedidoLancheUncheckedUpdateManyInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
    lancheComboId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoLancheListRelationFilter = {
    every?: Prisma.PedidoLancheWhereInput;
    some?: Prisma.PedidoLancheWhereInput;
    none?: Prisma.PedidoLancheWhereInput;
};
export type PedidoLancheOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PedidoLanchePedidoIdLancheComboIdCompoundUniqueInput = {
    pedidoId: number;
    lancheComboId: number;
};
export type PedidoLancheCountOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    lancheComboId?: Prisma.SortOrder;
};
export type PedidoLancheAvgOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    lancheComboId?: Prisma.SortOrder;
};
export type PedidoLancheMaxOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    lancheComboId?: Prisma.SortOrder;
};
export type PedidoLancheMinOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    lancheComboId?: Prisma.SortOrder;
};
export type PedidoLancheSumOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    lancheComboId?: Prisma.SortOrder;
};
export type PedidoLancheCreateNestedManyWithoutLancheComboInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput> | Prisma.PedidoLancheCreateWithoutLancheComboInput[] | Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput | Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput[];
    createMany?: Prisma.PedidoLancheCreateManyLancheComboInputEnvelope;
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
};
export type PedidoLancheUncheckedCreateNestedManyWithoutLancheComboInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput> | Prisma.PedidoLancheCreateWithoutLancheComboInput[] | Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput | Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput[];
    createMany?: Prisma.PedidoLancheCreateManyLancheComboInputEnvelope;
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
};
export type PedidoLancheUpdateManyWithoutLancheComboNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput> | Prisma.PedidoLancheCreateWithoutLancheComboInput[] | Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput | Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput[];
    upsert?: Prisma.PedidoLancheUpsertWithWhereUniqueWithoutLancheComboInput | Prisma.PedidoLancheUpsertWithWhereUniqueWithoutLancheComboInput[];
    createMany?: Prisma.PedidoLancheCreateManyLancheComboInputEnvelope;
    set?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    disconnect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    delete?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    update?: Prisma.PedidoLancheUpdateWithWhereUniqueWithoutLancheComboInput | Prisma.PedidoLancheUpdateWithWhereUniqueWithoutLancheComboInput[];
    updateMany?: Prisma.PedidoLancheUpdateManyWithWhereWithoutLancheComboInput | Prisma.PedidoLancheUpdateManyWithWhereWithoutLancheComboInput[];
    deleteMany?: Prisma.PedidoLancheScalarWhereInput | Prisma.PedidoLancheScalarWhereInput[];
};
export type PedidoLancheUncheckedUpdateManyWithoutLancheComboNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput> | Prisma.PedidoLancheCreateWithoutLancheComboInput[] | Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput | Prisma.PedidoLancheCreateOrConnectWithoutLancheComboInput[];
    upsert?: Prisma.PedidoLancheUpsertWithWhereUniqueWithoutLancheComboInput | Prisma.PedidoLancheUpsertWithWhereUniqueWithoutLancheComboInput[];
    createMany?: Prisma.PedidoLancheCreateManyLancheComboInputEnvelope;
    set?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    disconnect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    delete?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    update?: Prisma.PedidoLancheUpdateWithWhereUniqueWithoutLancheComboInput | Prisma.PedidoLancheUpdateWithWhereUniqueWithoutLancheComboInput[];
    updateMany?: Prisma.PedidoLancheUpdateManyWithWhereWithoutLancheComboInput | Prisma.PedidoLancheUpdateManyWithWhereWithoutLancheComboInput[];
    deleteMany?: Prisma.PedidoLancheScalarWhereInput | Prisma.PedidoLancheScalarWhereInput[];
};
export type PedidoLancheCreateNestedManyWithoutPedidoInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutPedidoInput, Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput> | Prisma.PedidoLancheCreateWithoutPedidoInput[] | Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput | Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput[];
    createMany?: Prisma.PedidoLancheCreateManyPedidoInputEnvelope;
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
};
export type PedidoLancheUncheckedCreateNestedManyWithoutPedidoInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutPedidoInput, Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput> | Prisma.PedidoLancheCreateWithoutPedidoInput[] | Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput | Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput[];
    createMany?: Prisma.PedidoLancheCreateManyPedidoInputEnvelope;
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
};
export type PedidoLancheUpdateManyWithoutPedidoNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutPedidoInput, Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput> | Prisma.PedidoLancheCreateWithoutPedidoInput[] | Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput | Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput[];
    upsert?: Prisma.PedidoLancheUpsertWithWhereUniqueWithoutPedidoInput | Prisma.PedidoLancheUpsertWithWhereUniqueWithoutPedidoInput[];
    createMany?: Prisma.PedidoLancheCreateManyPedidoInputEnvelope;
    set?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    disconnect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    delete?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    update?: Prisma.PedidoLancheUpdateWithWhereUniqueWithoutPedidoInput | Prisma.PedidoLancheUpdateWithWhereUniqueWithoutPedidoInput[];
    updateMany?: Prisma.PedidoLancheUpdateManyWithWhereWithoutPedidoInput | Prisma.PedidoLancheUpdateManyWithWhereWithoutPedidoInput[];
    deleteMany?: Prisma.PedidoLancheScalarWhereInput | Prisma.PedidoLancheScalarWhereInput[];
};
export type PedidoLancheUncheckedUpdateManyWithoutPedidoNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoLancheCreateWithoutPedidoInput, Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput> | Prisma.PedidoLancheCreateWithoutPedidoInput[] | Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput | Prisma.PedidoLancheCreateOrConnectWithoutPedidoInput[];
    upsert?: Prisma.PedidoLancheUpsertWithWhereUniqueWithoutPedidoInput | Prisma.PedidoLancheUpsertWithWhereUniqueWithoutPedidoInput[];
    createMany?: Prisma.PedidoLancheCreateManyPedidoInputEnvelope;
    set?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    disconnect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    delete?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    connect?: Prisma.PedidoLancheWhereUniqueInput | Prisma.PedidoLancheWhereUniqueInput[];
    update?: Prisma.PedidoLancheUpdateWithWhereUniqueWithoutPedidoInput | Prisma.PedidoLancheUpdateWithWhereUniqueWithoutPedidoInput[];
    updateMany?: Prisma.PedidoLancheUpdateManyWithWhereWithoutPedidoInput | Prisma.PedidoLancheUpdateManyWithWhereWithoutPedidoInput[];
    deleteMany?: Prisma.PedidoLancheScalarWhereInput | Prisma.PedidoLancheScalarWhereInput[];
};
export type PedidoLancheCreateWithoutLancheComboInput = {
    pedido: Prisma.PedidoCreateNestedOneWithoutLanchesInput;
};
export type PedidoLancheUncheckedCreateWithoutLancheComboInput = {
    pedidoId: number;
};
export type PedidoLancheCreateOrConnectWithoutLancheComboInput = {
    where: Prisma.PedidoLancheWhereUniqueInput;
    create: Prisma.XOR<Prisma.PedidoLancheCreateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput>;
};
export type PedidoLancheCreateManyLancheComboInputEnvelope = {
    data: Prisma.PedidoLancheCreateManyLancheComboInput | Prisma.PedidoLancheCreateManyLancheComboInput[];
};
export type PedidoLancheUpsertWithWhereUniqueWithoutLancheComboInput = {
    where: Prisma.PedidoLancheWhereUniqueInput;
    update: Prisma.XOR<Prisma.PedidoLancheUpdateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedUpdateWithoutLancheComboInput>;
    create: Prisma.XOR<Prisma.PedidoLancheCreateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedCreateWithoutLancheComboInput>;
};
export type PedidoLancheUpdateWithWhereUniqueWithoutLancheComboInput = {
    where: Prisma.PedidoLancheWhereUniqueInput;
    data: Prisma.XOR<Prisma.PedidoLancheUpdateWithoutLancheComboInput, Prisma.PedidoLancheUncheckedUpdateWithoutLancheComboInput>;
};
export type PedidoLancheUpdateManyWithWhereWithoutLancheComboInput = {
    where: Prisma.PedidoLancheScalarWhereInput;
    data: Prisma.XOR<Prisma.PedidoLancheUpdateManyMutationInput, Prisma.PedidoLancheUncheckedUpdateManyWithoutLancheComboInput>;
};
export type PedidoLancheScalarWhereInput = {
    AND?: Prisma.PedidoLancheScalarWhereInput | Prisma.PedidoLancheScalarWhereInput[];
    OR?: Prisma.PedidoLancheScalarWhereInput[];
    NOT?: Prisma.PedidoLancheScalarWhereInput | Prisma.PedidoLancheScalarWhereInput[];
    pedidoId?: Prisma.IntFilter<"PedidoLanche"> | number;
    lancheComboId?: Prisma.IntFilter<"PedidoLanche"> | number;
};
export type PedidoLancheCreateWithoutPedidoInput = {
    lancheCombo: Prisma.LancheComboCreateNestedOneWithoutPedidosInput;
};
export type PedidoLancheUncheckedCreateWithoutPedidoInput = {
    lancheComboId: number;
};
export type PedidoLancheCreateOrConnectWithoutPedidoInput = {
    where: Prisma.PedidoLancheWhereUniqueInput;
    create: Prisma.XOR<Prisma.PedidoLancheCreateWithoutPedidoInput, Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput>;
};
export type PedidoLancheCreateManyPedidoInputEnvelope = {
    data: Prisma.PedidoLancheCreateManyPedidoInput | Prisma.PedidoLancheCreateManyPedidoInput[];
};
export type PedidoLancheUpsertWithWhereUniqueWithoutPedidoInput = {
    where: Prisma.PedidoLancheWhereUniqueInput;
    update: Prisma.XOR<Prisma.PedidoLancheUpdateWithoutPedidoInput, Prisma.PedidoLancheUncheckedUpdateWithoutPedidoInput>;
    create: Prisma.XOR<Prisma.PedidoLancheCreateWithoutPedidoInput, Prisma.PedidoLancheUncheckedCreateWithoutPedidoInput>;
};
export type PedidoLancheUpdateWithWhereUniqueWithoutPedidoInput = {
    where: Prisma.PedidoLancheWhereUniqueInput;
    data: Prisma.XOR<Prisma.PedidoLancheUpdateWithoutPedidoInput, Prisma.PedidoLancheUncheckedUpdateWithoutPedidoInput>;
};
export type PedidoLancheUpdateManyWithWhereWithoutPedidoInput = {
    where: Prisma.PedidoLancheScalarWhereInput;
    data: Prisma.XOR<Prisma.PedidoLancheUpdateManyMutationInput, Prisma.PedidoLancheUncheckedUpdateManyWithoutPedidoInput>;
};
export type PedidoLancheCreateManyLancheComboInput = {
    pedidoId: number;
};
export type PedidoLancheUpdateWithoutLancheComboInput = {
    pedido?: Prisma.PedidoUpdateOneRequiredWithoutLanchesNestedInput;
};
export type PedidoLancheUncheckedUpdateWithoutLancheComboInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoLancheUncheckedUpdateManyWithoutLancheComboInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoLancheCreateManyPedidoInput = {
    lancheComboId: number;
};
export type PedidoLancheUpdateWithoutPedidoInput = {
    lancheCombo?: Prisma.LancheComboUpdateOneRequiredWithoutPedidosNestedInput;
};
export type PedidoLancheUncheckedUpdateWithoutPedidoInput = {
    lancheComboId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoLancheUncheckedUpdateManyWithoutPedidoInput = {
    lancheComboId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoLancheSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    pedidoId?: boolean;
    lancheComboId?: boolean;
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    lancheCombo?: boolean | Prisma.LancheComboDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pedidoLanche"]>;
export type PedidoLancheSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    pedidoId?: boolean;
    lancheComboId?: boolean;
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    lancheCombo?: boolean | Prisma.LancheComboDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pedidoLanche"]>;
export type PedidoLancheSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    pedidoId?: boolean;
    lancheComboId?: boolean;
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    lancheCombo?: boolean | Prisma.LancheComboDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pedidoLanche"]>;
export type PedidoLancheSelectScalar = {
    pedidoId?: boolean;
    lancheComboId?: boolean;
};
export type PedidoLancheOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"pedidoId" | "lancheComboId", ExtArgs["result"]["pedidoLanche"]>;
export type PedidoLancheInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    lancheCombo?: boolean | Prisma.LancheComboDefaultArgs<ExtArgs>;
};
export type PedidoLancheIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    lancheCombo?: boolean | Prisma.LancheComboDefaultArgs<ExtArgs>;
};
export type PedidoLancheIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    lancheCombo?: boolean | Prisma.LancheComboDefaultArgs<ExtArgs>;
};
export type $PedidoLanchePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PedidoLanche";
    objects: {
        pedido: Prisma.$PedidoPayload<ExtArgs>;
        lancheCombo: Prisma.$LancheComboPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        pedidoId: number;
        lancheComboId: number;
    }, ExtArgs["result"]["pedidoLanche"]>;
    composites: {};
};
export type PedidoLancheGetPayload<S extends boolean | null | undefined | PedidoLancheDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload, S>;
export type PedidoLancheCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PedidoLancheFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PedidoLancheCountAggregateInputType | true;
};
export interface PedidoLancheDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PedidoLanche'];
        meta: {
            name: 'PedidoLanche';
        };
    };
    findUnique<T extends PedidoLancheFindUniqueArgs>(args: Prisma.SelectSubset<T, PedidoLancheFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PedidoLancheFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PedidoLancheFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PedidoLancheFindFirstArgs>(args?: Prisma.SelectSubset<T, PedidoLancheFindFirstArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PedidoLancheFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PedidoLancheFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PedidoLancheFindManyArgs>(args?: Prisma.SelectSubset<T, PedidoLancheFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PedidoLancheCreateArgs>(args: Prisma.SelectSubset<T, PedidoLancheCreateArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PedidoLancheCreateManyArgs>(args?: Prisma.SelectSubset<T, PedidoLancheCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PedidoLancheCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PedidoLancheCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PedidoLancheDeleteArgs>(args: Prisma.SelectSubset<T, PedidoLancheDeleteArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PedidoLancheUpdateArgs>(args: Prisma.SelectSubset<T, PedidoLancheUpdateArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PedidoLancheDeleteManyArgs>(args?: Prisma.SelectSubset<T, PedidoLancheDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PedidoLancheUpdateManyArgs>(args: Prisma.SelectSubset<T, PedidoLancheUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PedidoLancheUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PedidoLancheUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PedidoLancheUpsertArgs>(args: Prisma.SelectSubset<T, PedidoLancheUpsertArgs<ExtArgs>>): Prisma.Prisma__PedidoLancheClient<runtime.Types.Result.GetResult<Prisma.$PedidoLanchePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PedidoLancheCountArgs>(args?: Prisma.Subset<T, PedidoLancheCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PedidoLancheCountAggregateOutputType> : number>;
    aggregate<T extends PedidoLancheAggregateArgs>(args: Prisma.Subset<T, PedidoLancheAggregateArgs>): Prisma.PrismaPromise<GetPedidoLancheAggregateType<T>>;
    groupBy<T extends PedidoLancheGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PedidoLancheGroupByArgs['orderBy'];
    } : {
        orderBy?: PedidoLancheGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PedidoLancheGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPedidoLancheGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PedidoLancheFieldRefs;
}
export interface Prisma__PedidoLancheClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pedido<T extends Prisma.PedidoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PedidoDefaultArgs<ExtArgs>>): Prisma.Prisma__PedidoClient<runtime.Types.Result.GetResult<Prisma.$PedidoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    lancheCombo<T extends Prisma.LancheComboDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LancheComboDefaultArgs<ExtArgs>>): Prisma.Prisma__LancheComboClient<runtime.Types.Result.GetResult<Prisma.$LancheComboPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PedidoLancheFieldRefs {
    readonly pedidoId: Prisma.FieldRef<"PedidoLanche", 'Int'>;
    readonly lancheComboId: Prisma.FieldRef<"PedidoLanche", 'Int'>;
}
export type PedidoLancheFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    where: Prisma.PedidoLancheWhereUniqueInput;
};
export type PedidoLancheFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    where: Prisma.PedidoLancheWhereUniqueInput;
};
export type PedidoLancheFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    where?: Prisma.PedidoLancheWhereInput;
    orderBy?: Prisma.PedidoLancheOrderByWithRelationInput | Prisma.PedidoLancheOrderByWithRelationInput[];
    cursor?: Prisma.PedidoLancheWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PedidoLancheScalarFieldEnum | Prisma.PedidoLancheScalarFieldEnum[];
};
export type PedidoLancheFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    where?: Prisma.PedidoLancheWhereInput;
    orderBy?: Prisma.PedidoLancheOrderByWithRelationInput | Prisma.PedidoLancheOrderByWithRelationInput[];
    cursor?: Prisma.PedidoLancheWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PedidoLancheScalarFieldEnum | Prisma.PedidoLancheScalarFieldEnum[];
};
export type PedidoLancheFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    where?: Prisma.PedidoLancheWhereInput;
    orderBy?: Prisma.PedidoLancheOrderByWithRelationInput | Prisma.PedidoLancheOrderByWithRelationInput[];
    cursor?: Prisma.PedidoLancheWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PedidoLancheScalarFieldEnum | Prisma.PedidoLancheScalarFieldEnum[];
};
export type PedidoLancheCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PedidoLancheCreateInput, Prisma.PedidoLancheUncheckedCreateInput>;
};
export type PedidoLancheCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PedidoLancheCreateManyInput | Prisma.PedidoLancheCreateManyInput[];
};
export type PedidoLancheCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    data: Prisma.PedidoLancheCreateManyInput | Prisma.PedidoLancheCreateManyInput[];
    include?: Prisma.PedidoLancheIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PedidoLancheUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PedidoLancheUpdateInput, Prisma.PedidoLancheUncheckedUpdateInput>;
    where: Prisma.PedidoLancheWhereUniqueInput;
};
export type PedidoLancheUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PedidoLancheUpdateManyMutationInput, Prisma.PedidoLancheUncheckedUpdateManyInput>;
    where?: Prisma.PedidoLancheWhereInput;
    limit?: number;
};
export type PedidoLancheUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PedidoLancheUpdateManyMutationInput, Prisma.PedidoLancheUncheckedUpdateManyInput>;
    where?: Prisma.PedidoLancheWhereInput;
    limit?: number;
    include?: Prisma.PedidoLancheIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PedidoLancheUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    where: Prisma.PedidoLancheWhereUniqueInput;
    create: Prisma.XOR<Prisma.PedidoLancheCreateInput, Prisma.PedidoLancheUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PedidoLancheUpdateInput, Prisma.PedidoLancheUncheckedUpdateInput>;
};
export type PedidoLancheDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
    where: Prisma.PedidoLancheWhereUniqueInput;
};
export type PedidoLancheDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PedidoLancheWhereInput;
    limit?: number;
};
export type PedidoLancheDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoLancheSelect<ExtArgs> | null;
    omit?: Prisma.PedidoLancheOmit<ExtArgs> | null;
    include?: Prisma.PedidoLancheInclude<ExtArgs> | null;
};
export {};

import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PedidoIngressoModel = runtime.Types.Result.DefaultSelection<Prisma.$PedidoIngressoPayload>;
export type AggregatePedidoIngresso = {
    _count: PedidoIngressoCountAggregateOutputType | null;
    _avg: PedidoIngressoAvgAggregateOutputType | null;
    _sum: PedidoIngressoSumAggregateOutputType | null;
    _min: PedidoIngressoMinAggregateOutputType | null;
    _max: PedidoIngressoMaxAggregateOutputType | null;
};
export type PedidoIngressoAvgAggregateOutputType = {
    pedidoId: number | null;
    ingressoId: number | null;
};
export type PedidoIngressoSumAggregateOutputType = {
    pedidoId: number | null;
    ingressoId: number | null;
};
export type PedidoIngressoMinAggregateOutputType = {
    pedidoId: number | null;
    ingressoId: number | null;
};
export type PedidoIngressoMaxAggregateOutputType = {
    pedidoId: number | null;
    ingressoId: number | null;
};
export type PedidoIngressoCountAggregateOutputType = {
    pedidoId: number;
    ingressoId: number;
    _all: number;
};
export type PedidoIngressoAvgAggregateInputType = {
    pedidoId?: true;
    ingressoId?: true;
};
export type PedidoIngressoSumAggregateInputType = {
    pedidoId?: true;
    ingressoId?: true;
};
export type PedidoIngressoMinAggregateInputType = {
    pedidoId?: true;
    ingressoId?: true;
};
export type PedidoIngressoMaxAggregateInputType = {
    pedidoId?: true;
    ingressoId?: true;
};
export type PedidoIngressoCountAggregateInputType = {
    pedidoId?: true;
    ingressoId?: true;
    _all?: true;
};
export type PedidoIngressoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PedidoIngressoWhereInput;
    orderBy?: Prisma.PedidoIngressoOrderByWithRelationInput | Prisma.PedidoIngressoOrderByWithRelationInput[];
    cursor?: Prisma.PedidoIngressoWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PedidoIngressoCountAggregateInputType;
    _avg?: PedidoIngressoAvgAggregateInputType;
    _sum?: PedidoIngressoSumAggregateInputType;
    _min?: PedidoIngressoMinAggregateInputType;
    _max?: PedidoIngressoMaxAggregateInputType;
};
export type GetPedidoIngressoAggregateType<T extends PedidoIngressoAggregateArgs> = {
    [P in keyof T & keyof AggregatePedidoIngresso]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePedidoIngresso[P]> : Prisma.GetScalarType<T[P], AggregatePedidoIngresso[P]>;
};
export type PedidoIngressoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PedidoIngressoWhereInput;
    orderBy?: Prisma.PedidoIngressoOrderByWithAggregationInput | Prisma.PedidoIngressoOrderByWithAggregationInput[];
    by: Prisma.PedidoIngressoScalarFieldEnum[] | Prisma.PedidoIngressoScalarFieldEnum;
    having?: Prisma.PedidoIngressoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PedidoIngressoCountAggregateInputType | true;
    _avg?: PedidoIngressoAvgAggregateInputType;
    _sum?: PedidoIngressoSumAggregateInputType;
    _min?: PedidoIngressoMinAggregateInputType;
    _max?: PedidoIngressoMaxAggregateInputType;
};
export type PedidoIngressoGroupByOutputType = {
    pedidoId: number;
    ingressoId: number;
    _count: PedidoIngressoCountAggregateOutputType | null;
    _avg: PedidoIngressoAvgAggregateOutputType | null;
    _sum: PedidoIngressoSumAggregateOutputType | null;
    _min: PedidoIngressoMinAggregateOutputType | null;
    _max: PedidoIngressoMaxAggregateOutputType | null;
};
type GetPedidoIngressoGroupByPayload<T extends PedidoIngressoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PedidoIngressoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PedidoIngressoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PedidoIngressoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PedidoIngressoGroupByOutputType[P]>;
}>>;
export type PedidoIngressoWhereInput = {
    AND?: Prisma.PedidoIngressoWhereInput | Prisma.PedidoIngressoWhereInput[];
    OR?: Prisma.PedidoIngressoWhereInput[];
    NOT?: Prisma.PedidoIngressoWhereInput | Prisma.PedidoIngressoWhereInput[];
    pedidoId?: Prisma.IntFilter<"PedidoIngresso"> | number;
    ingressoId?: Prisma.IntFilter<"PedidoIngresso"> | number;
    pedido?: Prisma.XOR<Prisma.PedidoScalarRelationFilter, Prisma.PedidoWhereInput>;
    ingresso?: Prisma.XOR<Prisma.IngressoScalarRelationFilter, Prisma.IngressoWhereInput>;
};
export type PedidoIngressoOrderByWithRelationInput = {
    pedidoId?: Prisma.SortOrder;
    ingressoId?: Prisma.SortOrder;
    pedido?: Prisma.PedidoOrderByWithRelationInput;
    ingresso?: Prisma.IngressoOrderByWithRelationInput;
};
export type PedidoIngressoWhereUniqueInput = Prisma.AtLeast<{
    pedidoId_ingressoId?: Prisma.PedidoIngressoPedidoIdIngressoIdCompoundUniqueInput;
    AND?: Prisma.PedidoIngressoWhereInput | Prisma.PedidoIngressoWhereInput[];
    OR?: Prisma.PedidoIngressoWhereInput[];
    NOT?: Prisma.PedidoIngressoWhereInput | Prisma.PedidoIngressoWhereInput[];
    pedidoId?: Prisma.IntFilter<"PedidoIngresso"> | number;
    ingressoId?: Prisma.IntFilter<"PedidoIngresso"> | number;
    pedido?: Prisma.XOR<Prisma.PedidoScalarRelationFilter, Prisma.PedidoWhereInput>;
    ingresso?: Prisma.XOR<Prisma.IngressoScalarRelationFilter, Prisma.IngressoWhereInput>;
}, "pedidoId_ingressoId">;
export type PedidoIngressoOrderByWithAggregationInput = {
    pedidoId?: Prisma.SortOrder;
    ingressoId?: Prisma.SortOrder;
    _count?: Prisma.PedidoIngressoCountOrderByAggregateInput;
    _avg?: Prisma.PedidoIngressoAvgOrderByAggregateInput;
    _max?: Prisma.PedidoIngressoMaxOrderByAggregateInput;
    _min?: Prisma.PedidoIngressoMinOrderByAggregateInput;
    _sum?: Prisma.PedidoIngressoSumOrderByAggregateInput;
};
export type PedidoIngressoScalarWhereWithAggregatesInput = {
    AND?: Prisma.PedidoIngressoScalarWhereWithAggregatesInput | Prisma.PedidoIngressoScalarWhereWithAggregatesInput[];
    OR?: Prisma.PedidoIngressoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PedidoIngressoScalarWhereWithAggregatesInput | Prisma.PedidoIngressoScalarWhereWithAggregatesInput[];
    pedidoId?: Prisma.IntWithAggregatesFilter<"PedidoIngresso"> | number;
    ingressoId?: Prisma.IntWithAggregatesFilter<"PedidoIngresso"> | number;
};
export type PedidoIngressoCreateInput = {
    pedido: Prisma.PedidoCreateNestedOneWithoutIngressosInput;
    ingresso: Prisma.IngressoCreateNestedOneWithoutPedidosInput;
};
export type PedidoIngressoUncheckedCreateInput = {
    pedidoId: number;
    ingressoId: number;
};
export type PedidoIngressoUpdateInput = {
    pedido?: Prisma.PedidoUpdateOneRequiredWithoutIngressosNestedInput;
    ingresso?: Prisma.IngressoUpdateOneRequiredWithoutPedidosNestedInput;
};
export type PedidoIngressoUncheckedUpdateInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
    ingressoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoIngressoCreateManyInput = {
    pedidoId: number;
    ingressoId: number;
};
export type PedidoIngressoUpdateManyMutationInput = {};
export type PedidoIngressoUncheckedUpdateManyInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
    ingressoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoIngressoListRelationFilter = {
    every?: Prisma.PedidoIngressoWhereInput;
    some?: Prisma.PedidoIngressoWhereInput;
    none?: Prisma.PedidoIngressoWhereInput;
};
export type PedidoIngressoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PedidoIngressoPedidoIdIngressoIdCompoundUniqueInput = {
    pedidoId: number;
    ingressoId: number;
};
export type PedidoIngressoCountOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    ingressoId?: Prisma.SortOrder;
};
export type PedidoIngressoAvgOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    ingressoId?: Prisma.SortOrder;
};
export type PedidoIngressoMaxOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    ingressoId?: Prisma.SortOrder;
};
export type PedidoIngressoMinOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    ingressoId?: Prisma.SortOrder;
};
export type PedidoIngressoSumOrderByAggregateInput = {
    pedidoId?: Prisma.SortOrder;
    ingressoId?: Prisma.SortOrder;
};
export type PedidoIngressoCreateNestedManyWithoutIngressoInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput> | Prisma.PedidoIngressoCreateWithoutIngressoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput | Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyIngressoInputEnvelope;
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
};
export type PedidoIngressoUncheckedCreateNestedManyWithoutIngressoInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput> | Prisma.PedidoIngressoCreateWithoutIngressoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput | Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyIngressoInputEnvelope;
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
};
export type PedidoIngressoUpdateManyWithoutIngressoNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput> | Prisma.PedidoIngressoCreateWithoutIngressoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput | Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput[];
    upsert?: Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutIngressoInput | Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutIngressoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyIngressoInputEnvelope;
    set?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    disconnect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    delete?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    update?: Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutIngressoInput | Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutIngressoInput[];
    updateMany?: Prisma.PedidoIngressoUpdateManyWithWhereWithoutIngressoInput | Prisma.PedidoIngressoUpdateManyWithWhereWithoutIngressoInput[];
    deleteMany?: Prisma.PedidoIngressoScalarWhereInput | Prisma.PedidoIngressoScalarWhereInput[];
};
export type PedidoIngressoUncheckedUpdateManyWithoutIngressoNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput> | Prisma.PedidoIngressoCreateWithoutIngressoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput | Prisma.PedidoIngressoCreateOrConnectWithoutIngressoInput[];
    upsert?: Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutIngressoInput | Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutIngressoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyIngressoInputEnvelope;
    set?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    disconnect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    delete?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    update?: Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutIngressoInput | Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutIngressoInput[];
    updateMany?: Prisma.PedidoIngressoUpdateManyWithWhereWithoutIngressoInput | Prisma.PedidoIngressoUpdateManyWithWhereWithoutIngressoInput[];
    deleteMany?: Prisma.PedidoIngressoScalarWhereInput | Prisma.PedidoIngressoScalarWhereInput[];
};
export type PedidoIngressoCreateNestedManyWithoutPedidoInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput> | Prisma.PedidoIngressoCreateWithoutPedidoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput | Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyPedidoInputEnvelope;
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
};
export type PedidoIngressoUncheckedCreateNestedManyWithoutPedidoInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput> | Prisma.PedidoIngressoCreateWithoutPedidoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput | Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyPedidoInputEnvelope;
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
};
export type PedidoIngressoUpdateManyWithoutPedidoNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput> | Prisma.PedidoIngressoCreateWithoutPedidoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput | Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput[];
    upsert?: Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutPedidoInput | Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutPedidoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyPedidoInputEnvelope;
    set?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    disconnect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    delete?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    update?: Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutPedidoInput | Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutPedidoInput[];
    updateMany?: Prisma.PedidoIngressoUpdateManyWithWhereWithoutPedidoInput | Prisma.PedidoIngressoUpdateManyWithWhereWithoutPedidoInput[];
    deleteMany?: Prisma.PedidoIngressoScalarWhereInput | Prisma.PedidoIngressoScalarWhereInput[];
};
export type PedidoIngressoUncheckedUpdateManyWithoutPedidoNestedInput = {
    create?: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput> | Prisma.PedidoIngressoCreateWithoutPedidoInput[] | Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput[];
    connectOrCreate?: Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput | Prisma.PedidoIngressoCreateOrConnectWithoutPedidoInput[];
    upsert?: Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutPedidoInput | Prisma.PedidoIngressoUpsertWithWhereUniqueWithoutPedidoInput[];
    createMany?: Prisma.PedidoIngressoCreateManyPedidoInputEnvelope;
    set?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    disconnect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    delete?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    connect?: Prisma.PedidoIngressoWhereUniqueInput | Prisma.PedidoIngressoWhereUniqueInput[];
    update?: Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutPedidoInput | Prisma.PedidoIngressoUpdateWithWhereUniqueWithoutPedidoInput[];
    updateMany?: Prisma.PedidoIngressoUpdateManyWithWhereWithoutPedidoInput | Prisma.PedidoIngressoUpdateManyWithWhereWithoutPedidoInput[];
    deleteMany?: Prisma.PedidoIngressoScalarWhereInput | Prisma.PedidoIngressoScalarWhereInput[];
};
export type PedidoIngressoCreateWithoutIngressoInput = {
    pedido: Prisma.PedidoCreateNestedOneWithoutIngressosInput;
};
export type PedidoIngressoUncheckedCreateWithoutIngressoInput = {
    pedidoId: number;
};
export type PedidoIngressoCreateOrConnectWithoutIngressoInput = {
    where: Prisma.PedidoIngressoWhereUniqueInput;
    create: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput>;
};
export type PedidoIngressoCreateManyIngressoInputEnvelope = {
    data: Prisma.PedidoIngressoCreateManyIngressoInput | Prisma.PedidoIngressoCreateManyIngressoInput[];
};
export type PedidoIngressoUpsertWithWhereUniqueWithoutIngressoInput = {
    where: Prisma.PedidoIngressoWhereUniqueInput;
    update: Prisma.XOR<Prisma.PedidoIngressoUpdateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedUpdateWithoutIngressoInput>;
    create: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedCreateWithoutIngressoInput>;
};
export type PedidoIngressoUpdateWithWhereUniqueWithoutIngressoInput = {
    where: Prisma.PedidoIngressoWhereUniqueInput;
    data: Prisma.XOR<Prisma.PedidoIngressoUpdateWithoutIngressoInput, Prisma.PedidoIngressoUncheckedUpdateWithoutIngressoInput>;
};
export type PedidoIngressoUpdateManyWithWhereWithoutIngressoInput = {
    where: Prisma.PedidoIngressoScalarWhereInput;
    data: Prisma.XOR<Prisma.PedidoIngressoUpdateManyMutationInput, Prisma.PedidoIngressoUncheckedUpdateManyWithoutIngressoInput>;
};
export type PedidoIngressoScalarWhereInput = {
    AND?: Prisma.PedidoIngressoScalarWhereInput | Prisma.PedidoIngressoScalarWhereInput[];
    OR?: Prisma.PedidoIngressoScalarWhereInput[];
    NOT?: Prisma.PedidoIngressoScalarWhereInput | Prisma.PedidoIngressoScalarWhereInput[];
    pedidoId?: Prisma.IntFilter<"PedidoIngresso"> | number;
    ingressoId?: Prisma.IntFilter<"PedidoIngresso"> | number;
};
export type PedidoIngressoCreateWithoutPedidoInput = {
    ingresso: Prisma.IngressoCreateNestedOneWithoutPedidosInput;
};
export type PedidoIngressoUncheckedCreateWithoutPedidoInput = {
    ingressoId: number;
};
export type PedidoIngressoCreateOrConnectWithoutPedidoInput = {
    where: Prisma.PedidoIngressoWhereUniqueInput;
    create: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput>;
};
export type PedidoIngressoCreateManyPedidoInputEnvelope = {
    data: Prisma.PedidoIngressoCreateManyPedidoInput | Prisma.PedidoIngressoCreateManyPedidoInput[];
};
export type PedidoIngressoUpsertWithWhereUniqueWithoutPedidoInput = {
    where: Prisma.PedidoIngressoWhereUniqueInput;
    update: Prisma.XOR<Prisma.PedidoIngressoUpdateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedUpdateWithoutPedidoInput>;
    create: Prisma.XOR<Prisma.PedidoIngressoCreateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedCreateWithoutPedidoInput>;
};
export type PedidoIngressoUpdateWithWhereUniqueWithoutPedidoInput = {
    where: Prisma.PedidoIngressoWhereUniqueInput;
    data: Prisma.XOR<Prisma.PedidoIngressoUpdateWithoutPedidoInput, Prisma.PedidoIngressoUncheckedUpdateWithoutPedidoInput>;
};
export type PedidoIngressoUpdateManyWithWhereWithoutPedidoInput = {
    where: Prisma.PedidoIngressoScalarWhereInput;
    data: Prisma.XOR<Prisma.PedidoIngressoUpdateManyMutationInput, Prisma.PedidoIngressoUncheckedUpdateManyWithoutPedidoInput>;
};
export type PedidoIngressoCreateManyIngressoInput = {
    pedidoId: number;
};
export type PedidoIngressoUpdateWithoutIngressoInput = {
    pedido?: Prisma.PedidoUpdateOneRequiredWithoutIngressosNestedInput;
};
export type PedidoIngressoUncheckedUpdateWithoutIngressoInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoIngressoUncheckedUpdateManyWithoutIngressoInput = {
    pedidoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoIngressoCreateManyPedidoInput = {
    ingressoId: number;
};
export type PedidoIngressoUpdateWithoutPedidoInput = {
    ingresso?: Prisma.IngressoUpdateOneRequiredWithoutPedidosNestedInput;
};
export type PedidoIngressoUncheckedUpdateWithoutPedidoInput = {
    ingressoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoIngressoUncheckedUpdateManyWithoutPedidoInput = {
    ingressoId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type PedidoIngressoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    pedidoId?: boolean;
    ingressoId?: boolean;
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    ingresso?: boolean | Prisma.IngressoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pedidoIngresso"]>;
export type PedidoIngressoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    pedidoId?: boolean;
    ingressoId?: boolean;
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    ingresso?: boolean | Prisma.IngressoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pedidoIngresso"]>;
export type PedidoIngressoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    pedidoId?: boolean;
    ingressoId?: boolean;
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    ingresso?: boolean | Prisma.IngressoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pedidoIngresso"]>;
export type PedidoIngressoSelectScalar = {
    pedidoId?: boolean;
    ingressoId?: boolean;
};
export type PedidoIngressoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"pedidoId" | "ingressoId", ExtArgs["result"]["pedidoIngresso"]>;
export type PedidoIngressoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    ingresso?: boolean | Prisma.IngressoDefaultArgs<ExtArgs>;
};
export type PedidoIngressoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    ingresso?: boolean | Prisma.IngressoDefaultArgs<ExtArgs>;
};
export type PedidoIngressoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pedido?: boolean | Prisma.PedidoDefaultArgs<ExtArgs>;
    ingresso?: boolean | Prisma.IngressoDefaultArgs<ExtArgs>;
};
export type $PedidoIngressoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PedidoIngresso";
    objects: {
        pedido: Prisma.$PedidoPayload<ExtArgs>;
        ingresso: Prisma.$IngressoPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        pedidoId: number;
        ingressoId: number;
    }, ExtArgs["result"]["pedidoIngresso"]>;
    composites: {};
};
export type PedidoIngressoGetPayload<S extends boolean | null | undefined | PedidoIngressoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload, S>;
export type PedidoIngressoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PedidoIngressoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PedidoIngressoCountAggregateInputType | true;
};
export interface PedidoIngressoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PedidoIngresso'];
        meta: {
            name: 'PedidoIngresso';
        };
    };
    findUnique<T extends PedidoIngressoFindUniqueArgs>(args: Prisma.SelectSubset<T, PedidoIngressoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PedidoIngressoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PedidoIngressoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PedidoIngressoFindFirstArgs>(args?: Prisma.SelectSubset<T, PedidoIngressoFindFirstArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PedidoIngressoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PedidoIngressoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PedidoIngressoFindManyArgs>(args?: Prisma.SelectSubset<T, PedidoIngressoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PedidoIngressoCreateArgs>(args: Prisma.SelectSubset<T, PedidoIngressoCreateArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PedidoIngressoCreateManyArgs>(args?: Prisma.SelectSubset<T, PedidoIngressoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PedidoIngressoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PedidoIngressoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PedidoIngressoDeleteArgs>(args: Prisma.SelectSubset<T, PedidoIngressoDeleteArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PedidoIngressoUpdateArgs>(args: Prisma.SelectSubset<T, PedidoIngressoUpdateArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PedidoIngressoDeleteManyArgs>(args?: Prisma.SelectSubset<T, PedidoIngressoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PedidoIngressoUpdateManyArgs>(args: Prisma.SelectSubset<T, PedidoIngressoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PedidoIngressoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PedidoIngressoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PedidoIngressoUpsertArgs>(args: Prisma.SelectSubset<T, PedidoIngressoUpsertArgs<ExtArgs>>): Prisma.Prisma__PedidoIngressoClient<runtime.Types.Result.GetResult<Prisma.$PedidoIngressoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PedidoIngressoCountArgs>(args?: Prisma.Subset<T, PedidoIngressoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PedidoIngressoCountAggregateOutputType> : number>;
    aggregate<T extends PedidoIngressoAggregateArgs>(args: Prisma.Subset<T, PedidoIngressoAggregateArgs>): Prisma.PrismaPromise<GetPedidoIngressoAggregateType<T>>;
    groupBy<T extends PedidoIngressoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PedidoIngressoGroupByArgs['orderBy'];
    } : {
        orderBy?: PedidoIngressoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PedidoIngressoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPedidoIngressoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PedidoIngressoFieldRefs;
}
export interface Prisma__PedidoIngressoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    pedido<T extends Prisma.PedidoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PedidoDefaultArgs<ExtArgs>>): Prisma.Prisma__PedidoClient<runtime.Types.Result.GetResult<Prisma.$PedidoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    ingresso<T extends Prisma.IngressoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.IngressoDefaultArgs<ExtArgs>>): Prisma.Prisma__IngressoClient<runtime.Types.Result.GetResult<Prisma.$IngressoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PedidoIngressoFieldRefs {
    readonly pedidoId: Prisma.FieldRef<"PedidoIngresso", 'Int'>;
    readonly ingressoId: Prisma.FieldRef<"PedidoIngresso", 'Int'>;
}
export type PedidoIngressoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    where: Prisma.PedidoIngressoWhereUniqueInput;
};
export type PedidoIngressoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    where: Prisma.PedidoIngressoWhereUniqueInput;
};
export type PedidoIngressoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    where?: Prisma.PedidoIngressoWhereInput;
    orderBy?: Prisma.PedidoIngressoOrderByWithRelationInput | Prisma.PedidoIngressoOrderByWithRelationInput[];
    cursor?: Prisma.PedidoIngressoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PedidoIngressoScalarFieldEnum | Prisma.PedidoIngressoScalarFieldEnum[];
};
export type PedidoIngressoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    where?: Prisma.PedidoIngressoWhereInput;
    orderBy?: Prisma.PedidoIngressoOrderByWithRelationInput | Prisma.PedidoIngressoOrderByWithRelationInput[];
    cursor?: Prisma.PedidoIngressoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PedidoIngressoScalarFieldEnum | Prisma.PedidoIngressoScalarFieldEnum[];
};
export type PedidoIngressoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    where?: Prisma.PedidoIngressoWhereInput;
    orderBy?: Prisma.PedidoIngressoOrderByWithRelationInput | Prisma.PedidoIngressoOrderByWithRelationInput[];
    cursor?: Prisma.PedidoIngressoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PedidoIngressoScalarFieldEnum | Prisma.PedidoIngressoScalarFieldEnum[];
};
export type PedidoIngressoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PedidoIngressoCreateInput, Prisma.PedidoIngressoUncheckedCreateInput>;
};
export type PedidoIngressoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PedidoIngressoCreateManyInput | Prisma.PedidoIngressoCreateManyInput[];
};
export type PedidoIngressoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    data: Prisma.PedidoIngressoCreateManyInput | Prisma.PedidoIngressoCreateManyInput[];
    include?: Prisma.PedidoIngressoIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PedidoIngressoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PedidoIngressoUpdateInput, Prisma.PedidoIngressoUncheckedUpdateInput>;
    where: Prisma.PedidoIngressoWhereUniqueInput;
};
export type PedidoIngressoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PedidoIngressoUpdateManyMutationInput, Prisma.PedidoIngressoUncheckedUpdateManyInput>;
    where?: Prisma.PedidoIngressoWhereInput;
    limit?: number;
};
export type PedidoIngressoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PedidoIngressoUpdateManyMutationInput, Prisma.PedidoIngressoUncheckedUpdateManyInput>;
    where?: Prisma.PedidoIngressoWhereInput;
    limit?: number;
    include?: Prisma.PedidoIngressoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PedidoIngressoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    where: Prisma.PedidoIngressoWhereUniqueInput;
    create: Prisma.XOR<Prisma.PedidoIngressoCreateInput, Prisma.PedidoIngressoUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PedidoIngressoUpdateInput, Prisma.PedidoIngressoUncheckedUpdateInput>;
};
export type PedidoIngressoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
    where: Prisma.PedidoIngressoWhereUniqueInput;
};
export type PedidoIngressoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PedidoIngressoWhereInput;
    limit?: number;
};
export type PedidoIngressoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PedidoIngressoSelect<ExtArgs> | null;
    omit?: Prisma.PedidoIngressoOmit<ExtArgs> | null;
    include?: Prisma.PedidoIngressoInclude<ExtArgs> | null;
};
export {};

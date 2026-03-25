import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GeneroModel = runtime.Types.Result.DefaultSelection<Prisma.$GeneroPayload>;
export type AggregateGenero = {
    _count: GeneroCountAggregateOutputType | null;
    _avg: GeneroAvgAggregateOutputType | null;
    _sum: GeneroSumAggregateOutputType | null;
    _min: GeneroMinAggregateOutputType | null;
    _max: GeneroMaxAggregateOutputType | null;
};
export type GeneroAvgAggregateOutputType = {
    id: number | null;
};
export type GeneroSumAggregateOutputType = {
    id: number | null;
};
export type GeneroMinAggregateOutputType = {
    id: number | null;
    nome: string | null;
};
export type GeneroMaxAggregateOutputType = {
    id: number | null;
    nome: string | null;
};
export type GeneroCountAggregateOutputType = {
    id: number;
    nome: number;
    _all: number;
};
export type GeneroAvgAggregateInputType = {
    id?: true;
};
export type GeneroSumAggregateInputType = {
    id?: true;
};
export type GeneroMinAggregateInputType = {
    id?: true;
    nome?: true;
};
export type GeneroMaxAggregateInputType = {
    id?: true;
    nome?: true;
};
export type GeneroCountAggregateInputType = {
    id?: true;
    nome?: true;
    _all?: true;
};
export type GeneroAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GeneroWhereInput;
    orderBy?: Prisma.GeneroOrderByWithRelationInput | Prisma.GeneroOrderByWithRelationInput[];
    cursor?: Prisma.GeneroWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GeneroCountAggregateInputType;
    _avg?: GeneroAvgAggregateInputType;
    _sum?: GeneroSumAggregateInputType;
    _min?: GeneroMinAggregateInputType;
    _max?: GeneroMaxAggregateInputType;
};
export type GetGeneroAggregateType<T extends GeneroAggregateArgs> = {
    [P in keyof T & keyof AggregateGenero]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGenero[P]> : Prisma.GetScalarType<T[P], AggregateGenero[P]>;
};
export type GeneroGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GeneroWhereInput;
    orderBy?: Prisma.GeneroOrderByWithAggregationInput | Prisma.GeneroOrderByWithAggregationInput[];
    by: Prisma.GeneroScalarFieldEnum[] | Prisma.GeneroScalarFieldEnum;
    having?: Prisma.GeneroScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GeneroCountAggregateInputType | true;
    _avg?: GeneroAvgAggregateInputType;
    _sum?: GeneroSumAggregateInputType;
    _min?: GeneroMinAggregateInputType;
    _max?: GeneroMaxAggregateInputType;
};
export type GeneroGroupByOutputType = {
    id: number;
    nome: string;
    _count: GeneroCountAggregateOutputType | null;
    _avg: GeneroAvgAggregateOutputType | null;
    _sum: GeneroSumAggregateOutputType | null;
    _min: GeneroMinAggregateOutputType | null;
    _max: GeneroMaxAggregateOutputType | null;
};
type GetGeneroGroupByPayload<T extends GeneroGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GeneroGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GeneroGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GeneroGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GeneroGroupByOutputType[P]>;
}>>;
export type GeneroWhereInput = {
    AND?: Prisma.GeneroWhereInput | Prisma.GeneroWhereInput[];
    OR?: Prisma.GeneroWhereInput[];
    NOT?: Prisma.GeneroWhereInput | Prisma.GeneroWhereInput[];
    id?: Prisma.IntFilter<"Genero"> | number;
    nome?: Prisma.StringFilter<"Genero"> | string;
    filmes?: Prisma.FilmeListRelationFilter;
};
export type GeneroOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    filmes?: Prisma.FilmeOrderByRelationAggregateInput;
};
export type GeneroWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    nome?: string;
    AND?: Prisma.GeneroWhereInput | Prisma.GeneroWhereInput[];
    OR?: Prisma.GeneroWhereInput[];
    NOT?: Prisma.GeneroWhereInput | Prisma.GeneroWhereInput[];
    filmes?: Prisma.FilmeListRelationFilter;
}, "id" | "nome">;
export type GeneroOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    _count?: Prisma.GeneroCountOrderByAggregateInput;
    _avg?: Prisma.GeneroAvgOrderByAggregateInput;
    _max?: Prisma.GeneroMaxOrderByAggregateInput;
    _min?: Prisma.GeneroMinOrderByAggregateInput;
    _sum?: Prisma.GeneroSumOrderByAggregateInput;
};
export type GeneroScalarWhereWithAggregatesInput = {
    AND?: Prisma.GeneroScalarWhereWithAggregatesInput | Prisma.GeneroScalarWhereWithAggregatesInput[];
    OR?: Prisma.GeneroScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GeneroScalarWhereWithAggregatesInput | Prisma.GeneroScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Genero"> | number;
    nome?: Prisma.StringWithAggregatesFilter<"Genero"> | string;
};
export type GeneroCreateInput = {
    nome: string;
    filmes?: Prisma.FilmeCreateNestedManyWithoutGeneroInput;
};
export type GeneroUncheckedCreateInput = {
    id?: number;
    nome: string;
    filmes?: Prisma.FilmeUncheckedCreateNestedManyWithoutGeneroInput;
};
export type GeneroUpdateInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    filmes?: Prisma.FilmeUpdateManyWithoutGeneroNestedInput;
};
export type GeneroUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    filmes?: Prisma.FilmeUncheckedUpdateManyWithoutGeneroNestedInput;
};
export type GeneroCreateManyInput = {
    id?: number;
    nome: string;
};
export type GeneroUpdateManyMutationInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GeneroUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GeneroCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
};
export type GeneroAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type GeneroMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
};
export type GeneroMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
};
export type GeneroSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type GeneroScalarRelationFilter = {
    is?: Prisma.GeneroWhereInput;
    isNot?: Prisma.GeneroWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type GeneroCreateNestedOneWithoutFilmesInput = {
    create?: Prisma.XOR<Prisma.GeneroCreateWithoutFilmesInput, Prisma.GeneroUncheckedCreateWithoutFilmesInput>;
    connectOrCreate?: Prisma.GeneroCreateOrConnectWithoutFilmesInput;
    connect?: Prisma.GeneroWhereUniqueInput;
};
export type GeneroUpdateOneRequiredWithoutFilmesNestedInput = {
    create?: Prisma.XOR<Prisma.GeneroCreateWithoutFilmesInput, Prisma.GeneroUncheckedCreateWithoutFilmesInput>;
    connectOrCreate?: Prisma.GeneroCreateOrConnectWithoutFilmesInput;
    upsert?: Prisma.GeneroUpsertWithoutFilmesInput;
    connect?: Prisma.GeneroWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GeneroUpdateToOneWithWhereWithoutFilmesInput, Prisma.GeneroUpdateWithoutFilmesInput>, Prisma.GeneroUncheckedUpdateWithoutFilmesInput>;
};
export type GeneroCreateWithoutFilmesInput = {
    nome: string;
};
export type GeneroUncheckedCreateWithoutFilmesInput = {
    id?: number;
    nome: string;
};
export type GeneroCreateOrConnectWithoutFilmesInput = {
    where: Prisma.GeneroWhereUniqueInput;
    create: Prisma.XOR<Prisma.GeneroCreateWithoutFilmesInput, Prisma.GeneroUncheckedCreateWithoutFilmesInput>;
};
export type GeneroUpsertWithoutFilmesInput = {
    update: Prisma.XOR<Prisma.GeneroUpdateWithoutFilmesInput, Prisma.GeneroUncheckedUpdateWithoutFilmesInput>;
    create: Prisma.XOR<Prisma.GeneroCreateWithoutFilmesInput, Prisma.GeneroUncheckedCreateWithoutFilmesInput>;
    where?: Prisma.GeneroWhereInput;
};
export type GeneroUpdateToOneWithWhereWithoutFilmesInput = {
    where?: Prisma.GeneroWhereInput;
    data: Prisma.XOR<Prisma.GeneroUpdateWithoutFilmesInput, Prisma.GeneroUncheckedUpdateWithoutFilmesInput>;
};
export type GeneroUpdateWithoutFilmesInput = {
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GeneroUncheckedUpdateWithoutFilmesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type GeneroCountOutputType = {
    filmes: number;
};
export type GeneroCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    filmes?: boolean | GeneroCountOutputTypeCountFilmesArgs;
};
export type GeneroCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroCountOutputTypeSelect<ExtArgs> | null;
};
export type GeneroCountOutputTypeCountFilmesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FilmeWhereInput;
};
export type GeneroSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    filmes?: boolean | Prisma.Genero$filmesArgs<ExtArgs>;
    _count?: boolean | Prisma.GeneroCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["genero"]>;
export type GeneroSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
}, ExtArgs["result"]["genero"]>;
export type GeneroSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
}, ExtArgs["result"]["genero"]>;
export type GeneroSelectScalar = {
    id?: boolean;
    nome?: boolean;
};
export type GeneroOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nome", ExtArgs["result"]["genero"]>;
export type GeneroInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    filmes?: boolean | Prisma.Genero$filmesArgs<ExtArgs>;
    _count?: boolean | Prisma.GeneroCountOutputTypeDefaultArgs<ExtArgs>;
};
export type GeneroIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type GeneroIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $GeneroPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Genero";
    objects: {
        filmes: Prisma.$FilmePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        nome: string;
    }, ExtArgs["result"]["genero"]>;
    composites: {};
};
export type GeneroGetPayload<S extends boolean | null | undefined | GeneroDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GeneroPayload, S>;
export type GeneroCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GeneroFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GeneroCountAggregateInputType | true;
};
export interface GeneroDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Genero'];
        meta: {
            name: 'Genero';
        };
    };
    findUnique<T extends GeneroFindUniqueArgs>(args: Prisma.SelectSubset<T, GeneroFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GeneroFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GeneroFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GeneroFindFirstArgs>(args?: Prisma.SelectSubset<T, GeneroFindFirstArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GeneroFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GeneroFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GeneroFindManyArgs>(args?: Prisma.SelectSubset<T, GeneroFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GeneroCreateArgs>(args: Prisma.SelectSubset<T, GeneroCreateArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GeneroCreateManyArgs>(args?: Prisma.SelectSubset<T, GeneroCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GeneroCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GeneroCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GeneroDeleteArgs>(args: Prisma.SelectSubset<T, GeneroDeleteArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GeneroUpdateArgs>(args: Prisma.SelectSubset<T, GeneroUpdateArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GeneroDeleteManyArgs>(args?: Prisma.SelectSubset<T, GeneroDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GeneroUpdateManyArgs>(args: Prisma.SelectSubset<T, GeneroUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GeneroUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GeneroUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GeneroUpsertArgs>(args: Prisma.SelectSubset<T, GeneroUpsertArgs<ExtArgs>>): Prisma.Prisma__GeneroClient<runtime.Types.Result.GetResult<Prisma.$GeneroPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GeneroCountArgs>(args?: Prisma.Subset<T, GeneroCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GeneroCountAggregateOutputType> : number>;
    aggregate<T extends GeneroAggregateArgs>(args: Prisma.Subset<T, GeneroAggregateArgs>): Prisma.PrismaPromise<GetGeneroAggregateType<T>>;
    groupBy<T extends GeneroGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GeneroGroupByArgs['orderBy'];
    } : {
        orderBy?: GeneroGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GeneroGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGeneroGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GeneroFieldRefs;
}
export interface Prisma__GeneroClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    filmes<T extends Prisma.Genero$filmesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Genero$filmesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FilmePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GeneroFieldRefs {
    readonly id: Prisma.FieldRef<"Genero", 'Int'>;
    readonly nome: Prisma.FieldRef<"Genero", 'String'>;
}
export type GeneroFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    where: Prisma.GeneroWhereUniqueInput;
};
export type GeneroFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    where: Prisma.GeneroWhereUniqueInput;
};
export type GeneroFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    where?: Prisma.GeneroWhereInput;
    orderBy?: Prisma.GeneroOrderByWithRelationInput | Prisma.GeneroOrderByWithRelationInput[];
    cursor?: Prisma.GeneroWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GeneroScalarFieldEnum | Prisma.GeneroScalarFieldEnum[];
};
export type GeneroFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    where?: Prisma.GeneroWhereInput;
    orderBy?: Prisma.GeneroOrderByWithRelationInput | Prisma.GeneroOrderByWithRelationInput[];
    cursor?: Prisma.GeneroWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GeneroScalarFieldEnum | Prisma.GeneroScalarFieldEnum[];
};
export type GeneroFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    where?: Prisma.GeneroWhereInput;
    orderBy?: Prisma.GeneroOrderByWithRelationInput | Prisma.GeneroOrderByWithRelationInput[];
    cursor?: Prisma.GeneroWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GeneroScalarFieldEnum | Prisma.GeneroScalarFieldEnum[];
};
export type GeneroCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GeneroCreateInput, Prisma.GeneroUncheckedCreateInput>;
};
export type GeneroCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GeneroCreateManyInput | Prisma.GeneroCreateManyInput[];
};
export type GeneroCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    data: Prisma.GeneroCreateManyInput | Prisma.GeneroCreateManyInput[];
};
export type GeneroUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GeneroUpdateInput, Prisma.GeneroUncheckedUpdateInput>;
    where: Prisma.GeneroWhereUniqueInput;
};
export type GeneroUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GeneroUpdateManyMutationInput, Prisma.GeneroUncheckedUpdateManyInput>;
    where?: Prisma.GeneroWhereInput;
    limit?: number;
};
export type GeneroUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GeneroUpdateManyMutationInput, Prisma.GeneroUncheckedUpdateManyInput>;
    where?: Prisma.GeneroWhereInput;
    limit?: number;
};
export type GeneroUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    where: Prisma.GeneroWhereUniqueInput;
    create: Prisma.XOR<Prisma.GeneroCreateInput, Prisma.GeneroUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GeneroUpdateInput, Prisma.GeneroUncheckedUpdateInput>;
};
export type GeneroDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
    where: Prisma.GeneroWhereUniqueInput;
};
export type GeneroDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GeneroWhereInput;
    limit?: number;
};
export type Genero$filmesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FilmeSelect<ExtArgs> | null;
    omit?: Prisma.FilmeOmit<ExtArgs> | null;
    include?: Prisma.FilmeInclude<ExtArgs> | null;
    where?: Prisma.FilmeWhereInput;
    orderBy?: Prisma.FilmeOrderByWithRelationInput | Prisma.FilmeOrderByWithRelationInput[];
    cursor?: Prisma.FilmeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FilmeScalarFieldEnum | Prisma.FilmeScalarFieldEnum[];
};
export type GeneroDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GeneroSelect<ExtArgs> | null;
    omit?: Prisma.GeneroOmit<ExtArgs> | null;
    include?: Prisma.GeneroInclude<ExtArgs> | null;
};
export {};

import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Genero: "Genero";
    readonly Filme: "Filme";
    readonly Sala: "Sala";
    readonly Sessao: "Sessao";
    readonly Ingresso: "Ingresso";
    readonly LancheCombo: "LancheCombo";
    readonly Pedido: "Pedido";
    readonly PedidoIngresso: "PedidoIngresso";
    readonly PedidoLanche: "PedidoLanche";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "genero" | "filme" | "sala" | "sessao" | "ingresso" | "lancheCombo" | "pedido" | "pedidoIngresso" | "pedidoLanche";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Genero: {
            payload: Prisma.$GeneroPayload<ExtArgs>;
            fields: Prisma.GeneroFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.GeneroFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.GeneroFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>;
                };
                findFirst: {
                    args: Prisma.GeneroFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.GeneroFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>;
                };
                findMany: {
                    args: Prisma.GeneroFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>[];
                };
                create: {
                    args: Prisma.GeneroCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>;
                };
                createMany: {
                    args: Prisma.GeneroCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.GeneroCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>[];
                };
                delete: {
                    args: Prisma.GeneroDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>;
                };
                update: {
                    args: Prisma.GeneroUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>;
                };
                deleteMany: {
                    args: Prisma.GeneroDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.GeneroUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.GeneroUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>[];
                };
                upsert: {
                    args: Prisma.GeneroUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$GeneroPayload>;
                };
                aggregate: {
                    args: Prisma.GeneroAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateGenero>;
                };
                groupBy: {
                    args: Prisma.GeneroGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GeneroGroupByOutputType>[];
                };
                count: {
                    args: Prisma.GeneroCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.GeneroCountAggregateOutputType> | number;
                };
            };
        };
        Filme: {
            payload: Prisma.$FilmePayload<ExtArgs>;
            fields: Prisma.FilmeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.FilmeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.FilmeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>;
                };
                findFirst: {
                    args: Prisma.FilmeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.FilmeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>;
                };
                findMany: {
                    args: Prisma.FilmeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>[];
                };
                create: {
                    args: Prisma.FilmeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>;
                };
                createMany: {
                    args: Prisma.FilmeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.FilmeCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>[];
                };
                delete: {
                    args: Prisma.FilmeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>;
                };
                update: {
                    args: Prisma.FilmeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>;
                };
                deleteMany: {
                    args: Prisma.FilmeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.FilmeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.FilmeUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>[];
                };
                upsert: {
                    args: Prisma.FilmeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$FilmePayload>;
                };
                aggregate: {
                    args: Prisma.FilmeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateFilme>;
                };
                groupBy: {
                    args: Prisma.FilmeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FilmeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.FilmeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.FilmeCountAggregateOutputType> | number;
                };
            };
        };
        Sala: {
            payload: Prisma.$SalaPayload<ExtArgs>;
            fields: Prisma.SalaFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SalaFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SalaFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>;
                };
                findFirst: {
                    args: Prisma.SalaFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SalaFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>;
                };
                findMany: {
                    args: Prisma.SalaFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>[];
                };
                create: {
                    args: Prisma.SalaCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>;
                };
                createMany: {
                    args: Prisma.SalaCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SalaCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>[];
                };
                delete: {
                    args: Prisma.SalaDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>;
                };
                update: {
                    args: Prisma.SalaUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>;
                };
                deleteMany: {
                    args: Prisma.SalaDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SalaUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SalaUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>[];
                };
                upsert: {
                    args: Prisma.SalaUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaPayload>;
                };
                aggregate: {
                    args: Prisma.SalaAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSala>;
                };
                groupBy: {
                    args: Prisma.SalaGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SalaCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaCountAggregateOutputType> | number;
                };
            };
        };
        Sessao: {
            payload: Prisma.$SessaoPayload<ExtArgs>;
            fields: Prisma.SessaoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SessaoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SessaoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>;
                };
                findFirst: {
                    args: Prisma.SessaoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SessaoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>;
                };
                findMany: {
                    args: Prisma.SessaoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>[];
                };
                create: {
                    args: Prisma.SessaoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>;
                };
                createMany: {
                    args: Prisma.SessaoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SessaoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>[];
                };
                delete: {
                    args: Prisma.SessaoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>;
                };
                update: {
                    args: Prisma.SessaoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>;
                };
                deleteMany: {
                    args: Prisma.SessaoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SessaoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SessaoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>[];
                };
                upsert: {
                    args: Prisma.SessaoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SessaoPayload>;
                };
                aggregate: {
                    args: Prisma.SessaoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSessao>;
                };
                groupBy: {
                    args: Prisma.SessaoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessaoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SessaoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SessaoCountAggregateOutputType> | number;
                };
            };
        };
        Ingresso: {
            payload: Prisma.$IngressoPayload<ExtArgs>;
            fields: Prisma.IngressoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.IngressoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.IngressoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>;
                };
                findFirst: {
                    args: Prisma.IngressoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.IngressoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>;
                };
                findMany: {
                    args: Prisma.IngressoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>[];
                };
                create: {
                    args: Prisma.IngressoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>;
                };
                createMany: {
                    args: Prisma.IngressoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.IngressoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>[];
                };
                delete: {
                    args: Prisma.IngressoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>;
                };
                update: {
                    args: Prisma.IngressoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>;
                };
                deleteMany: {
                    args: Prisma.IngressoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.IngressoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.IngressoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>[];
                };
                upsert: {
                    args: Prisma.IngressoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$IngressoPayload>;
                };
                aggregate: {
                    args: Prisma.IngressoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateIngresso>;
                };
                groupBy: {
                    args: Prisma.IngressoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IngressoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.IngressoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.IngressoCountAggregateOutputType> | number;
                };
            };
        };
        LancheCombo: {
            payload: Prisma.$LancheComboPayload<ExtArgs>;
            fields: Prisma.LancheComboFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LancheComboFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LancheComboFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>;
                };
                findFirst: {
                    args: Prisma.LancheComboFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LancheComboFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>;
                };
                findMany: {
                    args: Prisma.LancheComboFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>[];
                };
                create: {
                    args: Prisma.LancheComboCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>;
                };
                createMany: {
                    args: Prisma.LancheComboCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LancheComboCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>[];
                };
                delete: {
                    args: Prisma.LancheComboDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>;
                };
                update: {
                    args: Prisma.LancheComboUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>;
                };
                deleteMany: {
                    args: Prisma.LancheComboDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LancheComboUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LancheComboUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>[];
                };
                upsert: {
                    args: Prisma.LancheComboUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LancheComboPayload>;
                };
                aggregate: {
                    args: Prisma.LancheComboAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLancheCombo>;
                };
                groupBy: {
                    args: Prisma.LancheComboGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LancheComboGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LancheComboCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LancheComboCountAggregateOutputType> | number;
                };
            };
        };
        Pedido: {
            payload: Prisma.$PedidoPayload<ExtArgs>;
            fields: Prisma.PedidoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PedidoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PedidoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>;
                };
                findFirst: {
                    args: Prisma.PedidoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PedidoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>;
                };
                findMany: {
                    args: Prisma.PedidoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>[];
                };
                create: {
                    args: Prisma.PedidoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>;
                };
                createMany: {
                    args: Prisma.PedidoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PedidoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>[];
                };
                delete: {
                    args: Prisma.PedidoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>;
                };
                update: {
                    args: Prisma.PedidoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>;
                };
                deleteMany: {
                    args: Prisma.PedidoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PedidoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PedidoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>[];
                };
                upsert: {
                    args: Prisma.PedidoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoPayload>;
                };
                aggregate: {
                    args: Prisma.PedidoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePedido>;
                };
                groupBy: {
                    args: Prisma.PedidoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PedidoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PedidoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PedidoCountAggregateOutputType> | number;
                };
            };
        };
        PedidoIngresso: {
            payload: Prisma.$PedidoIngressoPayload<ExtArgs>;
            fields: Prisma.PedidoIngressoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PedidoIngressoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PedidoIngressoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>;
                };
                findFirst: {
                    args: Prisma.PedidoIngressoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PedidoIngressoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>;
                };
                findMany: {
                    args: Prisma.PedidoIngressoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>[];
                };
                create: {
                    args: Prisma.PedidoIngressoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>;
                };
                createMany: {
                    args: Prisma.PedidoIngressoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PedidoIngressoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>[];
                };
                delete: {
                    args: Prisma.PedidoIngressoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>;
                };
                update: {
                    args: Prisma.PedidoIngressoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>;
                };
                deleteMany: {
                    args: Prisma.PedidoIngressoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PedidoIngressoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PedidoIngressoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>[];
                };
                upsert: {
                    args: Prisma.PedidoIngressoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoIngressoPayload>;
                };
                aggregate: {
                    args: Prisma.PedidoIngressoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePedidoIngresso>;
                };
                groupBy: {
                    args: Prisma.PedidoIngressoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PedidoIngressoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PedidoIngressoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PedidoIngressoCountAggregateOutputType> | number;
                };
            };
        };
        PedidoLanche: {
            payload: Prisma.$PedidoLanchePayload<ExtArgs>;
            fields: Prisma.PedidoLancheFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PedidoLancheFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PedidoLancheFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>;
                };
                findFirst: {
                    args: Prisma.PedidoLancheFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PedidoLancheFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>;
                };
                findMany: {
                    args: Prisma.PedidoLancheFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>[];
                };
                create: {
                    args: Prisma.PedidoLancheCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>;
                };
                createMany: {
                    args: Prisma.PedidoLancheCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PedidoLancheCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>[];
                };
                delete: {
                    args: Prisma.PedidoLancheDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>;
                };
                update: {
                    args: Prisma.PedidoLancheUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>;
                };
                deleteMany: {
                    args: Prisma.PedidoLancheDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PedidoLancheUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PedidoLancheUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>[];
                };
                upsert: {
                    args: Prisma.PedidoLancheUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PedidoLanchePayload>;
                };
                aggregate: {
                    args: Prisma.PedidoLancheAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePedidoLanche>;
                };
                groupBy: {
                    args: Prisma.PedidoLancheGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PedidoLancheGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PedidoLancheCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PedidoLancheCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const GeneroScalarFieldEnum: {
    readonly id: "id";
    readonly nome: "nome";
};
export type GeneroScalarFieldEnum = (typeof GeneroScalarFieldEnum)[keyof typeof GeneroScalarFieldEnum];
export declare const FilmeScalarFieldEnum: {
    readonly id: "id";
    readonly titulo: "titulo";
    readonly sinopse: "sinopse";
    readonly classificacaoEtaria: "classificacaoEtaria";
    readonly duracao: "duracao";
    readonly generoId: "generoId";
};
export type FilmeScalarFieldEnum = (typeof FilmeScalarFieldEnum)[keyof typeof FilmeScalarFieldEnum];
export declare const SalaScalarFieldEnum: {
    readonly id: "id";
    readonly numero: "numero";
    readonly capacidade: "capacidade";
};
export type SalaScalarFieldEnum = (typeof SalaScalarFieldEnum)[keyof typeof SalaScalarFieldEnum];
export declare const SessaoScalarFieldEnum: {
    readonly id: "id";
    readonly filmeId: "filmeId";
    readonly salaId: "salaId";
    readonly horarioInicio: "horarioInicio";
    readonly valorIngresso: "valorIngresso";
};
export type SessaoScalarFieldEnum = (typeof SessaoScalarFieldEnum)[keyof typeof SessaoScalarFieldEnum];
export declare const IngressoScalarFieldEnum: {
    readonly id: "id";
    readonly sessaoId: "sessaoId";
    readonly tipo: "tipo";
    readonly valorPago: "valorPago";
};
export type IngressoScalarFieldEnum = (typeof IngressoScalarFieldEnum)[keyof typeof IngressoScalarFieldEnum];
export declare const LancheComboScalarFieldEnum: {
    readonly id: "id";
    readonly nome: "nome";
    readonly descricao: "descricao";
    readonly preco: "preco";
};
export type LancheComboScalarFieldEnum = (typeof LancheComboScalarFieldEnum)[keyof typeof LancheComboScalarFieldEnum];
export declare const PedidoScalarFieldEnum: {
    readonly id: "id";
    readonly dataHora: "dataHora";
    readonly valorTotal: "valorTotal";
};
export type PedidoScalarFieldEnum = (typeof PedidoScalarFieldEnum)[keyof typeof PedidoScalarFieldEnum];
export declare const PedidoIngressoScalarFieldEnum: {
    readonly pedidoId: "pedidoId";
    readonly ingressoId: "ingressoId";
};
export type PedidoIngressoScalarFieldEnum = (typeof PedidoIngressoScalarFieldEnum)[keyof typeof PedidoIngressoScalarFieldEnum];
export declare const PedidoLancheScalarFieldEnum: {
    readonly pedidoId: "pedidoId";
    readonly lancheComboId: "lancheComboId";
};
export type PedidoLancheScalarFieldEnum = (typeof PedidoLancheScalarFieldEnum)[keyof typeof PedidoLancheScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export type PrismaClientOptions = ({
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
} | {
    accelerateUrl: string;
    adapter?: never;
}) & {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
};
export type GlobalOmitConfig = {
    genero?: Prisma.GeneroOmit;
    filme?: Prisma.FilmeOmit;
    sala?: Prisma.SalaOmit;
    sessao?: Prisma.SessaoOmit;
    ingresso?: Prisma.IngressoOmit;
    lancheCombo?: Prisma.LancheComboOmit;
    pedido?: Prisma.PedidoOmit;
    pedidoIngresso?: Prisma.PedidoIngressoOmit;
    pedidoLanche?: Prisma.PedidoLancheOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;

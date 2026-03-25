import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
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

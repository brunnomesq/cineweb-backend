"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.NullsOrder = exports.SortOrder = exports.PedidoLancheScalarFieldEnum = exports.PedidoIngressoScalarFieldEnum = exports.PedidoScalarFieldEnum = exports.LancheComboScalarFieldEnum = exports.IngressoScalarFieldEnum = exports.SessaoScalarFieldEnum = exports.SalaScalarFieldEnum = exports.FilmeScalarFieldEnum = exports.GeneroScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.5.0",
    engine: "280c870be64f457428992c43c1f6d557fab6e29e"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    Genero: 'Genero',
    Filme: 'Filme',
    Sala: 'Sala',
    Sessao: 'Sessao',
    Ingresso: 'Ingresso',
    LancheCombo: 'LancheCombo',
    Pedido: 'Pedido',
    PedidoIngresso: 'PedidoIngresso',
    PedidoLanche: 'PedidoLanche'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    Serializable: 'Serializable'
});
exports.GeneroScalarFieldEnum = {
    id: 'id',
    nome: 'nome'
};
exports.FilmeScalarFieldEnum = {
    id: 'id',
    titulo: 'titulo',
    sinopse: 'sinopse',
    classificacaoEtaria: 'classificacaoEtaria',
    duracao: 'duracao',
    generoId: 'generoId'
};
exports.SalaScalarFieldEnum = {
    id: 'id',
    numero: 'numero',
    capacidade: 'capacidade'
};
exports.SessaoScalarFieldEnum = {
    id: 'id',
    filmeId: 'filmeId',
    salaId: 'salaId',
    horarioInicio: 'horarioInicio',
    valorIngresso: 'valorIngresso'
};
exports.IngressoScalarFieldEnum = {
    id: 'id',
    sessaoId: 'sessaoId',
    tipo: 'tipo',
    valorPago: 'valorPago'
};
exports.LancheComboScalarFieldEnum = {
    id: 'id',
    nome: 'nome',
    descricao: 'descricao',
    preco: 'preco'
};
exports.PedidoScalarFieldEnum = {
    id: 'id',
    dataHora: 'dataHora',
    valorTotal: 'valorTotal'
};
exports.PedidoIngressoScalarFieldEnum = {
    pedidoId: 'pedidoId',
    ingressoId: 'ingressoId'
};
exports.PedidoLancheScalarFieldEnum = {
    pedidoId: 'pedidoId',
    lancheComboId: 'lancheComboId'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map
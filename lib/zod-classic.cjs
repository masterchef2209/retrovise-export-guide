var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var stdin_exports = {};
__export(stdin_exports, {
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRealError: () => ZodRealError,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _catch: () => _catch,
  _default: () => _default,
  _enum: () => _enum,
  _function: () => _function,
  _instanceof: () => _instanceof,
  _null: () => _null2,
  _undefined: () => _undefined2,
  _void: () => _void2,
  any: () => any,
  array: () => array,
  base64: () => base64,
  base64url: () => base64url,
  bigint: () => bigint,
  boolean: () => boolean,
  check: () => check,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  codec: () => codec,
  coerce_exports: () => coerce_exports,
  creditCard: () => creditCard,
  cuid: () => cuid,
  cuid2: () => cuid2,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date,
  decode: () => decode,
  decodeAsync: () => decodeAsync,
  deepPartial: () => deepPartial,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  encode: () => encode,
  encodeAsync: () => encodeAsync,
  exactOptional: () => exactOptional,
  external_exports: () => external_exports,
  file: () => file,
  float32: () => float32,
  float64: () => float64,
  fromJSONSchema: () => fromJSONSchema,
  getErrorMap: () => getErrorMap,
  guid: () => guid,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban,
  input: () => input,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  iso_exports: () => iso_exports,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid,
  lazy: () => lazy,
  literal: () => literal,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  mac: () => mac,
  map: () => map,
  meta: () => meta2,
  nan: () => nan,
  nanoid: () => nanoid,
  nativeEnum: () => nativeEnum,
  never: () => never,
  nonoptional: () => nonoptional,
  nullable: () => nullable,
  nullish: () => nullish,
  number: () => number,
  object: () => object,
  optional: () => optional,
  output: () => output,
  parse: () => parse,
  parseAsync: () => parseAsync,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  prefault: () => prefault,
  preprocess: () => preprocess,
  promise: () => promise,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  safeDecode: () => safeDecode,
  safeDecodeAsync: () => safeDecodeAsync,
  safeEncode: () => safeEncode,
  safeEncodeAsync: () => safeEncodeAsync,
  safeParse: () => safeParse,
  safeParseAsync: () => safeParseAsync,
  set: () => set,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObject,
  string: () => string,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  transform: () => transform,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid,
  union: () => union,
  unknown: () => unknown,
  url: () => url,
  uuid: () => uuid,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  xid: () => xid,
  xor: () => xor
});
module.exports = __toCommonJS(stdin_exports);
var import_zod_core = require("./zod-core.cjs");
var import_zod_compiler = require("./zod-compiler.cjs");
var import_zod_schemas = require("./zod-schemas.cjs");
var import_runtime = require("./runtime.cjs");
var external_exports = {};
(0, import_runtime.__export)(external_exports, {
  $brand: () => import_zod_schemas.$brand,
  $input: () => import_zod_core.$input,
  $output: () => import_zod_core.$output,
  INVALID: () => import_zod_compiler.INVALID,
  NEVER: () => import_zod_schemas.NEVER,
  TimePrecision: () => import_zod_core.TimePrecision,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCompileAsyncError: () => import_zod_compiler.ZodCompileAsyncError,
  ZodCompileUnsupportedError: () => import_zod_compiler.ZodCompileUnsupportedError,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRealError: () => ZodRealError,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base64,
  base64url: () => base64url,
  bigint: () => bigint,
  boolean: () => boolean,
  catch: () => _catch,
  check: () => check,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  clone: () => import_zod_schemas.clone,
  codec: () => codec,
  coerce: () => coerce_exports,
  compile: () => import_zod_compiler.compile,
  config: () => import_zod_schemas.config,
  core: () => import_zod_core.core_exports,
  creditCard: () => creditCard,
  cuid: () => cuid,
  cuid2: () => cuid2,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date,
  decode: () => decode,
  decodeAsync: () => decodeAsync,
  deepPartial: () => deepPartial,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  encode: () => encode,
  encodeAsync: () => encodeAsync,
  endsWith: () => import_zod_core._endsWith,
  enum: () => _enum,
  exactOptional: () => exactOptional,
  file: () => file,
  flattenError: () => import_zod_schemas.flattenError,
  float32: () => float32,
  float64: () => float64,
  formatError: () => import_zod_schemas.formatError,
  fromJSONSchema: () => fromJSONSchema,
  function: () => _function,
  getDiscriminatedOption: () => import_zod_schemas.getDiscriminatedOption,
  getErrorMap: () => getErrorMap,
  globalRegistry: () => import_zod_core.globalRegistry,
  gt: () => import_zod_core._gt,
  gte: () => import_zod_core._gte,
  guid: () => guid,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban,
  includes: () => import_zod_core._includes,
  input: () => input,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  iso: () => iso_exports,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid,
  lazy: () => lazy,
  length: () => import_zod_core._length,
  literal: () => literal,
  locales: () => import_zod_core.locales_exports,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  lowercase: () => import_zod_core._lowercase,
  lt: () => import_zod_core._lt,
  lte: () => import_zod_core._lte,
  mac: () => mac,
  map: () => map,
  maxLength: () => import_zod_core._maxLength,
  maxSize: () => import_zod_core._maxSize,
  memoizer: () => import_zod_compiler.memoizer,
  meta: () => meta2,
  mime: () => import_zod_core._mime,
  minLength: () => import_zod_core._minLength,
  minSize: () => import_zod_core._minSize,
  multipleOf: () => import_zod_core._multipleOf,
  nan: () => nan,
  nanoid: () => nanoid,
  nativeEnum: () => nativeEnum,
  negative: () => import_zod_core._negative,
  never: () => never,
  nonnegative: () => import_zod_core._nonnegative,
  nonoptional: () => nonoptional,
  nonpositive: () => import_zod_core._nonpositive,
  normalize: () => import_zod_core._normalize,
  null: () => _null2,
  nullable: () => nullable,
  nullish: () => nullish,
  number: () => number,
  object: () => object,
  optional: () => optional,
  output: () => output,
  overwrite: () => import_zod_core._overwrite,
  parse: () => parse,
  parseAsync: () => parseAsync,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  positive: () => import_zod_core._positive,
  prefault: () => prefault,
  preprocess: () => preprocess,
  prettifyError: () => import_zod_schemas.prettifyError,
  promise: () => promise,
  properties: () => import_zod_core._properties,
  property: () => import_zod_core._property,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  regex: () => import_zod_core._regex,
  regexes: () => import_zod_schemas.regexes_exports,
  registry: () => import_zod_core.registry,
  safeDecode: () => safeDecode,
  safeDecodeAsync: () => safeDecodeAsync,
  safeEncode: () => safeEncode,
  safeEncodeAsync: () => safeEncodeAsync,
  safeParse: () => safeParse,
  safeParseAsync: () => safeParseAsync,
  set: () => set,
  setErrorMap: () => setErrorMap,
  size: () => import_zod_core._size,
  slugify: () => import_zod_core._slugify,
  startsWith: () => import_zod_core._startsWith,
  strictObject: () => strictObject,
  string: () => string,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  toJSONSchema: () => import_zod_core.toJSONSchema,
  toLowerCase: () => import_zod_core._toLowerCase,
  toUpperCase: () => import_zod_core._toUpperCase,
  toZod: () => import_zod_schemas.toZod,
  transform: () => transform,
  treeifyError: () => import_zod_schemas.treeifyError,
  trim: () => import_zod_core._trim,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid,
  undefined: () => _undefined2,
  union: () => union,
  unknown: () => unknown,
  uppercase: () => import_zod_core._uppercase,
  url: () => url,
  util: () => import_zod_schemas.util_exports,
  uuid: () => uuid,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  validate: () => import_zod_schemas.validate,
  validateAsync: () => import_zod_schemas.validateAsync,
  void: () => _void2,
  withParser: () => import_zod_compiler.withParser,
  xid: () => xid,
  xor: () => xor
});
var schemas_exports = {};
(0, import_runtime.__export)(schemas_exports, {
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCreditCard: () => ZodCreditCard,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIBAN: () => ZodIBAN,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  ZodInstanceOf: () => ZodInstanceOf,
  ZodIntersection: () => ZodIntersection,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base64,
  base64url: () => base64url,
  bigint: () => bigint,
  boolean: () => boolean,
  catch: () => _catch,
  check: () => check,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  codec: () => codec,
  creditCard: () => creditCard,
  cuid: () => cuid,
  cuid2: () => cuid2,
  currencyCode: () => currencyCode2,
  custom: () => custom,
  date: () => date,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  enum: () => _enum,
  exactOptional: () => exactOptional,
  file: () => file,
  float32: () => float32,
  float64: () => float64,
  function: () => _function,
  guid: () => guid,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  iban: () => iban,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid,
  lazy: () => lazy,
  literal: () => literal,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  mac: () => mac,
  map: () => map,
  meta: () => meta2,
  nan: () => nan,
  nanoid: () => nanoid,
  nativeEnum: () => nativeEnum,
  never: () => never,
  nonoptional: () => nonoptional,
  null: () => _null2,
  nullable: () => nullable,
  nullish: () => nullish,
  number: () => number,
  object: () => object,
  optional: () => optional,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  prefault: () => prefault,
  preprocess: () => preprocess,
  promise: () => promise,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  set: () => set,
  strictObject: () => strictObject,
  string: () => string,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  transform: () => transform,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid,
  undefined: () => _undefined2,
  union: () => union,
  unknown: () => unknown,
  url: () => url,
  uuid: () => uuid,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  void: () => _void2,
  xid: () => xid,
  xor: () => xor
});
var checks_exports = {};
(0, import_runtime.__export)(checks_exports, {
  endsWith: () => import_zod_core._endsWith,
  gt: () => import_zod_core._gt,
  gte: () => import_zod_core._gte,
  includes: () => import_zod_core._includes,
  length: () => import_zod_core._length,
  lowercase: () => import_zod_core._lowercase,
  lt: () => import_zod_core._lt,
  lte: () => import_zod_core._lte,
  maxLength: () => import_zod_core._maxLength,
  maxSize: () => import_zod_core._maxSize,
  mime: () => import_zod_core._mime,
  minLength: () => import_zod_core._minLength,
  minSize: () => import_zod_core._minSize,
  multipleOf: () => import_zod_core._multipleOf,
  negative: () => import_zod_core._negative,
  nonnegative: () => import_zod_core._nonnegative,
  nonpositive: () => import_zod_core._nonpositive,
  normalize: () => import_zod_core._normalize,
  overwrite: () => import_zod_core._overwrite,
  positive: () => import_zod_core._positive,
  properties: () => import_zod_core._properties,
  property: () => import_zod_core._property,
  regex: () => import_zod_core._regex,
  size: () => import_zod_core._size,
  slugify: () => import_zod_core._slugify,
  startsWith: () => import_zod_core._startsWith,
  toLowerCase: () => import_zod_core._toLowerCase,
  toUpperCase: () => import_zod_core._toUpperCase,
  trim: () => import_zod_core._trim,
  uppercase: () => import_zod_core._uppercase
});
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer = (inst, issues) => {
  import_zod_schemas.$ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self) => (mapper) => (0, import_zod_schemas.formatError)(self, mapper));
  _lazyMethod(proto, "flatten", (self) => (mapper) => (0, import_zod_schemas.flattenError)(self, mapper));
  _lazyMethod(proto, "addIssue", (self) => (issue) => {
    self.issues.push(issue);
    self.message = JSON.stringify(self.issues, import_zod_schemas.jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self) => (issues2) => {
    self.issues.push(...issues2);
    self.message = JSON.stringify(self.issues, import_zod_schemas.jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodError = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodError", initializer);
var ZodRealError = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodError", initializer, void 0, {
  Parent: Error
});
var parse = /* @__PURE__ */ (0, import_zod_schemas._parse)(ZodRealError);
var parseAsync = /* @__PURE__ */ (0, import_zod_schemas._parseAsync)(ZodRealError);
var safeParse = /* @__PURE__ */ (0, import_zod_schemas._safeParse)(ZodRealError);
var safeParseAsync = /* @__PURE__ */ (0, import_zod_schemas._safeParseAsync)(ZodRealError);
var encode = /* @__PURE__ */ (0, import_zod_schemas._encode)(ZodRealError);
var decode = /* @__PURE__ */ (0, import_zod_schemas._decode)(ZodRealError);
var encodeAsync = /* @__PURE__ */ (0, import_zod_schemas._encodeAsync)(ZodRealError);
var decodeAsync = /* @__PURE__ */ (0, import_zod_schemas._decodeAsync)(ZodRealError);
var safeEncode = /* @__PURE__ */ (0, import_zod_schemas._safeEncode)(ZodRealError);
var safeDecode = /* @__PURE__ */ (0, import_zod_schemas._safeDecode)(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ (0, import_zod_schemas._safeEncodeAsync)(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ (0, import_zod_schemas._safeDecodeAsync)(ZodRealError);
function _ensureDefaultLocale() {
  if (!import_zod_schemas.globalConfig.localeError)
    (0, import_zod_schemas.config)((0, import_zod_core.en_default)());
}
function _ensureDefaultMemoizer() {
  if (!import_zod_schemas.globalConfig.memoizer)
    (0, import_zod_schemas.config)({ memoizer: (0, import_zod_compiler.memoizer)() });
}
var ZodType = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  import_zod_schemas.$ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(import_zod_schemas.util_exports.mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return (0, import_zod_schemas.clone)(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta3) {
    reg.add(this, meta3);
    return this;
  },
  refine(check2, params) {
    return this.check(refine(check2, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check((0, import_zod_core._overwrite)(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    import_zod_core.globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return import_zod_core.globalRegistry.get(this);
    const cl = this.clone();
    import_zod_core.globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return import_zod_schemas.util_exports.hide(this, "~standard", {
      ...(0, import_zod_schemas.standardProps)(this),
      jsonSchema: {
        input: (0, import_zod_core.createStandardJSONSchemaMethod)(this, "input"),
        output: (0, import_zod_core.createStandardJSONSchemaMethod)(this, "output")
      }
    });
  },
  set "~standard"(value) {
    import_zod_schemas.util_exports.own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    import_zod_schemas.util_exports.own(this, "spa", value);
  },
  validate(data, params) {
    return (0, import_zod_schemas.validate)(this, data, params);
  },
  validateAsync(data, params) {
    return (0, import_zod_schemas.validateAsync)(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return (0, import_zod_core.createToJSONSchemaMethod)(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return import_zod_core.globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ (0, import_zod_schemas.$constructor)(
  "_ZodString",
  (inst, def) => {
    import_zod_schemas.$ZodString.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.stringProcessor)(inst, ctx, json2, params);
  },
  /* @__PURE__ */ import_zod_schemas.util_exports.derived({
    format: (inst) => (0, import_zod_core.aggregateChecks)(inst).format ?? null,
    minLength: (inst) => (0, import_zod_core.aggregateChecks)(inst).minimum ?? null,
    maxLength: (inst) => (0, import_zod_core.aggregateChecks)(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check((0, import_zod_core._regex)(...args));
    },
    includes(...args) {
      return this.check((0, import_zod_core._includes)(...args));
    },
    startsWith(...args) {
      return this.check((0, import_zod_core._startsWith)(...args));
    },
    endsWith(...args) {
      return this.check((0, import_zod_core._endsWith)(...args));
    },
    min(...args) {
      return this.check((0, import_zod_core._minLength)(...args));
    },
    max(...args) {
      return this.check((0, import_zod_core._maxLength)(...args));
    },
    length(...args) {
      return this.check((0, import_zod_core._length)(...args));
    },
    nonempty(...args) {
      return this.check((0, import_zod_core._minLength)(1, ...args));
    },
    lowercase(params) {
      return this.check((0, import_zod_core._lowercase)(params));
    },
    uppercase(params) {
      return this.check((0, import_zod_core._uppercase)(params));
    },
    trim() {
      return this.check((0, import_zod_core._trim)());
    },
    normalize(...args) {
      return this.check((0, import_zod_core._normalize)(...args));
    },
    toLowerCase() {
      return this.check((0, import_zod_core._toLowerCase)());
    },
    toUpperCase() {
      return this.check((0, import_zod_core._toUpperCase)());
    },
    slugify() {
      return this.check((0, import_zod_core._slugify)());
    }
  })
);
var ZodString = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodString", (inst, def) => {
  import_zod_schemas.$ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check((0, import_zod_core._email)(ZodEmail, params));
  },
  url(params) {
    return this.check((0, import_zod_core._url)(ZodURL, params));
  },
  jwt(params) {
    return this.check((0, import_zod_core._jwt)(ZodJWT, params));
  },
  emoji(params) {
    return this.check((0, import_zod_core._emoji)(ZodEmoji, params));
  },
  guid(params) {
    return this.check((0, import_zod_core._guid)(ZodGUID, params));
  },
  uuid(params) {
    return this.check((0, import_zod_core._uuid)(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check((0, import_zod_core._uuidv4)(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check((0, import_zod_core._uuidv6)(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check((0, import_zod_core._uuidv7)(ZodUUID, params));
  },
  nanoid(params) {
    return this.check((0, import_zod_core._nanoid)(ZodNanoID, params));
  },
  cuid(params) {
    return this.check((0, import_zod_core._cuid)(ZodCUID, params));
  },
  cuid2(params) {
    return this.check((0, import_zod_core._cuid2)(ZodCUID2, params));
  },
  ulid(params) {
    return this.check((0, import_zod_core._ulid)(ZodULID, params));
  },
  base64(params) {
    return this.check((0, import_zod_core._base64)(ZodBase64, params));
  },
  base64url(params) {
    return this.check((0, import_zod_core._base64url)(ZodBase64URL, params));
  },
  xid(params) {
    return this.check((0, import_zod_core._xid)(ZodXID, params));
  },
  ksuid(params) {
    return this.check((0, import_zod_core._ksuid)(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check((0, import_zod_core._ipv4)(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check((0, import_zod_core._ipv6)(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check((0, import_zod_core._cidrv4)(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check((0, import_zod_core._cidrv6)(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check((0, import_zod_core._e164)(ZodE164, params));
  },
  datetime(params) {
    return this.check((0, import_zod_core._isoDateTime)(ZodISODateTime, params));
  },
  date(params) {
    return this.check((0, import_zod_core._isoDate)(ZodISODate, params));
  },
  time(params) {
    return this.check((0, import_zod_core._isoTime)(ZodISOTime, params));
  },
  duration(params) {
    return this.check((0, import_zod_core._isoDuration)(ZodISODuration, params));
  }
});
function string(params) {
  return (0, import_zod_core._string)(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodStringFormat", (inst, def) => {
  import_zod_schemas.$ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodISODateTime", (inst, def) => {
  import_zod_schemas.$ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodISODate", (inst, def) => {
  import_zod_schemas.$ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodISOTime", (inst, def) => {
  import_zod_schemas.$ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodISODuration", (inst, def) => {
  import_zod_schemas.$ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodEmail", (inst, def) => {
  import_zod_schemas.$ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email(params) {
  return (0, import_zod_core._email)(ZodEmail, params);
}
var ZodGUID = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodGUID", (inst, def) => {
  import_zod_schemas.$ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function guid(params) {
  return (0, import_zod_core._guid)(ZodGUID, params);
}
var ZodUUID = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodUUID", (inst, def) => {
  import_zod_schemas.$ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid(params) {
  return (0, import_zod_core._uuid)(ZodUUID, params);
}
function uuidv4(params) {
  return (0, import_zod_core._uuidv4)(ZodUUID, params);
}
function uuidv6(params) {
  return (0, import_zod_core._uuidv6)(ZodUUID, params);
}
function uuidv7(params) {
  return (0, import_zod_core._uuidv7)(ZodUUID, params);
}
var ZodURL = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodURL", (inst, def) => {
  import_zod_schemas.$ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return (0, import_zod_core._url)(ZodURL, params);
}
function httpUrl(params) {
  return (0, import_zod_core._url)(ZodURL, {
    protocol: import_zod_schemas.httpProtocol,
    hostname: import_zod_schemas.domain,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodEmoji = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodEmoji", (inst, def) => {
  import_zod_schemas.$ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function emoji(params) {
  return (0, import_zod_core._emoji)(ZodEmoji, params);
}
var ZodNanoID = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodNanoID", (inst, def) => {
  import_zod_schemas.$ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function nanoid(params) {
  return (0, import_zod_core._nanoid)(ZodNanoID, params);
}
var ZodCUID = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCUID", (inst, def) => {
  import_zod_schemas.$ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid(params) {
  return (0, import_zod_core._cuid)(ZodCUID, params);
}
var ZodCUID2 = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCUID2", (inst, def) => {
  import_zod_schemas.$ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid2(params) {
  return (0, import_zod_core._cuid2)(ZodCUID2, params);
}
var ZodULID = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodULID", (inst, def) => {
  import_zod_schemas.$ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ulid(params) {
  return (0, import_zod_core._ulid)(ZodULID, params);
}
var ZodXID = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodXID", (inst, def) => {
  import_zod_schemas.$ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function xid(params) {
  return (0, import_zod_core._xid)(ZodXID, params);
}
var ZodKSUID = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodKSUID", (inst, def) => {
  import_zod_schemas.$ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ksuid(params) {
  return (0, import_zod_core._ksuid)(ZodKSUID, params);
}
var ZodIPv4 = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodIPv4", (inst, def) => {
  import_zod_schemas.$ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv4(params) {
  return (0, import_zod_core._ipv4)(ZodIPv4, params);
}
var ZodMAC = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodMAC", (inst, def) => {
  import_zod_schemas.$ZodMAC.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function mac(params) {
  return (0, import_zod_core._mac)(ZodMAC, params);
}
var ZodIPv6 = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodIPv6", (inst, def) => {
  import_zod_schemas.$ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv6(params) {
  return (0, import_zod_core._ipv6)(ZodIPv6, params);
}
var ZodCIDRv4 = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCIDRv4", (inst, def) => {
  import_zod_schemas.$ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv4(params) {
  return (0, import_zod_core._cidrv4)(ZodCIDRv4, params);
}
var ZodCIDRv6 = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCIDRv6", (inst, def) => {
  import_zod_schemas.$ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv6(params) {
  return (0, import_zod_core._cidrv6)(ZodCIDRv6, params);
}
var ZodBase64 = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodBase64", (inst, def) => {
  import_zod_schemas.$ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64(params) {
  return (0, import_zod_core._base64)(ZodBase64, params);
}
var ZodBase64URL = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodBase64URL", (inst, def) => {
  import_zod_schemas.$ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64url(params) {
  return (0, import_zod_core._base64url)(ZodBase64URL, params);
}
var ZodE164 = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodE164", (inst, def) => {
  import_zod_schemas.$ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function e164(params) {
  return (0, import_zod_core._e164)(ZodE164, params);
}
var ZodCreditCard = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCreditCard", (inst, def) => {
  import_zod_schemas.$ZodCreditCard.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function creditCard(params) {
  return (0, import_zod_core._creditCard)(ZodCreditCard, params);
}
var ZodIBAN = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodIBAN", (inst, def) => {
  import_zod_schemas.$ZodIBAN.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function iban(params) {
  return (0, import_zod_core._iban)(ZodIBAN, params);
}
var ZodJWT = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodJWT", (inst, def) => {
  import_zod_schemas.$ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function jwt(params) {
  return (0, import_zod_core._jwt)(ZodJWT, params);
}
var ZodCustomStringFormat = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCustomStringFormat", (inst, def) => {
  import_zod_schemas.$ZodCustomStringFormat.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return (0, import_zod_core._stringFormat)(ZodCustomStringFormat, format, fnOrRegex, _params);
}
function hostname2(_params) {
  return (0, import_zod_core._stringFormat)(ZodCustomStringFormat, "hostname", import_zod_schemas.hostname, _params);
}
function hex2(_params) {
  return (0, import_zod_core._stringFormat)(ZodCustomStringFormat, "hex", import_zod_schemas.hex, _params);
}
function currencyCode2(_params) {
  return (0, import_zod_core._stringFormat)(ZodCustomStringFormat, "currency_code", import_zod_schemas.currencyCode, _params);
}
function hash(alg, params) {
  const enc = params?.enc ?? "hex";
  const format = `${alg}_${enc}`;
  const regex = import_zod_schemas.regexes_exports[format];
  if (!regex)
    throw new Error(`Unrecognized hash format: ${format}`);
  return (0, import_zod_core._stringFormat)(ZodCustomStringFormat, format, regex, params);
}
var ZodNumber = /* @__PURE__ */ (0, import_zod_schemas.$constructor)(
  "ZodNumber",
  (inst, def) => {
    import_zod_schemas.$ZodNumber.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.numberProcessor)(inst, ctx, json2, params);
    inst.isFinite = true;
  },
  /* @__PURE__ */ import_zod_schemas.util_exports.derived({
    minValue: (inst) => {
      const { minimum, exclusiveMinimum } = (0, import_zod_core.aggregateChecks)(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      const { maximum, exclusiveMaximum } = (0, import_zod_core.aggregateChecks)(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      const { isInt, multipleOf } = (0, import_zod_core.aggregateChecks)(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => (0, import_zod_core.aggregateChecks)(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check((0, import_zod_core._gt)(value, params));
    },
    gte(value, params) {
      return this.check((0, import_zod_core._gte)(value, params));
    },
    min(value, params) {
      return this.check((0, import_zod_core._gte)(value, params));
    },
    lt(value, params) {
      return this.check((0, import_zod_core._lt)(value, params));
    },
    lte(value, params) {
      return this.check((0, import_zod_core._lte)(value, params));
    },
    max(value, params) {
      return this.check((0, import_zod_core._lte)(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check((0, import_zod_core._gt)(0, params));
    },
    nonnegative(params) {
      return this.check((0, import_zod_core._gte)(0, params));
    },
    negative(params) {
      return this.check((0, import_zod_core._lt)(0, params));
    },
    nonpositive(params) {
      return this.check((0, import_zod_core._lte)(0, params));
    },
    multipleOf(value, params) {
      return this.check((0, import_zod_core._multipleOf)(value, params));
    },
    step(value, params) {
      return this.check((0, import_zod_core._multipleOf)(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number(params) {
  return (0, import_zod_core._number)(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodNumberFormat", (inst, def) => {
  import_zod_schemas.$ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return (0, import_zod_core._int)(ZodNumberFormat, params);
}
function float32(params) {
  return (0, import_zod_core._float32)(ZodNumberFormat, params);
}
function float64(params) {
  return (0, import_zod_core._float64)(ZodNumberFormat, params);
}
function int32(params) {
  return (0, import_zod_core._int32)(ZodNumberFormat, params);
}
function uint32(params) {
  return (0, import_zod_core._uint32)(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodBoolean", (inst, def) => {
  import_zod_schemas.$ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.booleanProcessor)(inst, ctx, json2, params);
});
function boolean(params) {
  return (0, import_zod_core._boolean)(ZodBoolean, params);
}
var ZodBigInt = /* @__PURE__ */ (0, import_zod_schemas.$constructor)(
  "ZodBigInt",
  (inst, def) => {
    import_zod_schemas.$ZodBigInt.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.bigintProcessor)(inst, ctx, json2, params);
  },
  /* @__PURE__ */ import_zod_schemas.util_exports.derived({
    minValue: (inst) => (0, import_zod_core.aggregateChecks)(inst).minimum ?? null,
    maxValue: (inst) => (0, import_zod_core.aggregateChecks)(inst).maximum ?? null,
    format: (inst) => (0, import_zod_core.aggregateChecks)(inst).format ?? null
  }, {
    gte(value, params) {
      return this.check((0, import_zod_core._gte)(value, params));
    },
    min(value, params) {
      return this.check((0, import_zod_core._gte)(value, params));
    },
    gt(value, params) {
      return this.check((0, import_zod_core._gt)(value, params));
    },
    lt(value, params) {
      return this.check((0, import_zod_core._lt)(value, params));
    },
    lte(value, params) {
      return this.check((0, import_zod_core._lte)(value, params));
    },
    max(value, params) {
      return this.check((0, import_zod_core._lte)(value, params));
    },
    positive(params) {
      return this.check((0, import_zod_core._gt)(BigInt(0), params));
    },
    negative(params) {
      return this.check((0, import_zod_core._lt)(BigInt(0), params));
    },
    nonpositive(params) {
      return this.check((0, import_zod_core._lte)(BigInt(0), params));
    },
    nonnegative(params) {
      return this.check((0, import_zod_core._gte)(BigInt(0), params));
    },
    multipleOf(value, params) {
      return this.check((0, import_zod_core._multipleOf)(value, params));
    }
  })
);
function bigint(params) {
  return (0, import_zod_core._bigint)(ZodBigInt, params);
}
var ZodBigIntFormat = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodBigIntFormat", (inst, def) => {
  import_zod_schemas.$ZodBigIntFormat.init(inst, def);
  ZodBigInt.init(inst, def);
});
function int64(params) {
  return (0, import_zod_core._int64)(ZodBigIntFormat, params);
}
function uint64(params) {
  return (0, import_zod_core._uint64)(ZodBigIntFormat, params);
}
var ZodSymbol = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodSymbol", (inst, def) => {
  import_zod_schemas.$ZodSymbol.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.symbolProcessor)(inst, ctx, json2, params);
});
function symbol(params) {
  return (0, import_zod_core._symbol)(ZodSymbol, params);
}
var ZodUndefined = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodUndefined", (inst, def) => {
  import_zod_schemas.$ZodUndefined.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.undefinedProcessor)(inst, ctx, json2, params);
});
function _undefined2(params) {
  return (0, import_zod_core._undefined)(ZodUndefined, params);
}
var ZodNull = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodNull", (inst, def) => {
  import_zod_schemas.$ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.nullProcessor)(inst, ctx, json2, params);
});
function _null2(params) {
  return (0, import_zod_core._null)(ZodNull, params);
}
var ZodAny = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodAny", (inst, def) => {
  import_zod_schemas.$ZodAny.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.anyProcessor)(inst, ctx, json2, params);
});
function any() {
  return (0, import_zod_core._any)(ZodAny);
}
var ZodUnknown = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodUnknown", (inst, def) => {
  import_zod_schemas.$ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.unknownProcessor)(inst, ctx, json2, params);
});
function unknown() {
  return (0, import_zod_core._unknown)(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodNever", (inst, def) => {
  import_zod_schemas.$ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.neverProcessor)(inst, ctx, json2, params);
});
function never(params) {
  return (0, import_zod_core._never)(ZodNever, params);
}
var ZodVoid = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodVoid", (inst, def) => {
  import_zod_schemas.$ZodVoid.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.voidProcessor)(inst, ctx, json2, params);
});
function _void2(params) {
  return (0, import_zod_core._void)(ZodVoid, params);
}
var ZodDate = /* @__PURE__ */ (0, import_zod_schemas.$constructor)(
  "ZodDate",
  (inst, def) => {
    import_zod_schemas.$ZodDate.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.dateProcessor)(inst, ctx, json2, params);
    inst.min = (value, params) => inst.check((0, import_zod_core._gte)(value, params));
    inst.max = (value, params) => inst.check((0, import_zod_core._lte)(value, params));
  },
  /* @__PURE__ */ import_zod_schemas.util_exports.derived({
    minDate: (inst) => {
      const { minimum } = (0, import_zod_core.aggregateChecks)(inst);
      return minimum ? new Date(minimum) : null;
    },
    maxDate: (inst) => {
      const { maximum } = (0, import_zod_core.aggregateChecks)(inst);
      return maximum ? new Date(maximum) : null;
    }
  }, {})
);
function date(params) {
  return (0, import_zod_core._date)(ZodDate, params);
}
var ZodArray = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  import_zod_schemas.$ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.arrayProcessor)(inst, ctx, json2, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check((0, import_zod_core._minLength)(n, params));
  },
  nonempty(params) {
    return this.check((0, import_zod_core._minLength)(1, params));
  },
  max(n, params) {
    return this.check((0, import_zod_core._maxLength)(n, params));
  },
  length(n, params) {
    return this.check((0, import_zod_core._length)(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return (0, import_zod_core._array)(ZodArray, element, params);
}
function keyof(schema) {
  const shape = schema._zod.def.shape;
  return _enum(Object.keys(shape));
}
var ZodObject = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  import_zod_schemas.$ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.objectProcessor)(inst, ctx, json2, params);
  import_zod_schemas.util_exports.installLazyProp(inst, "shape", (self) => self._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(import_zod_schemas.util_exports.mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(import_zod_schemas.util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(import_zod_schemas.util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(import_zod_schemas.util_exports.mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(import_zod_schemas.util_exports.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return import_zod_schemas.util_exports.extend(this, incoming);
  },
  safeExtend(incoming) {
    return import_zod_schemas.util_exports.safeExtend(this, incoming);
  },
  merge(other) {
    return import_zod_schemas.util_exports.merge(this, other);
  },
  pick(mask) {
    return import_zod_schemas.util_exports.pick(this, mask);
  },
  omit(mask) {
    return import_zod_schemas.util_exports.omit(this, mask);
  },
  partial(...args) {
    return import_zod_schemas.util_exports.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return import_zod_schemas.util_exports.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return import_zod_schemas.util_exports.required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...import_zod_schemas.util_exports.normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodUnion", (inst, def) => {
  import_zod_schemas.$ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.unionProcessor)(inst, ctx, json2, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodXor = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodXor", (inst, def) => {
  ZodUnion.init(inst, def);
  import_zod_schemas.$ZodXor.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.unionProcessor)(inst, ctx, json2, params);
  inst.options = def.options;
});
function xor(options, params) {
  return new ZodXor({
    type: "union",
    options,
    inclusive: false,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  import_zod_schemas.$ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodIntersection", (inst, def) => {
  import_zod_schemas.$ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.intersectionProcessor)(inst, ctx, json2, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodTuple = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer();
  import_zod_schemas.$ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.tupleProcessor)(inst, ctx, json2, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest
    });
  },
  partial() {
    const def = this._zod.def;
    if (def.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map((item) => new ZodOptional({ type: "optional", innerType: item }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof import_zod_schemas.$ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodRecord = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  import_zod_schemas.$ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.recordProcessor)(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string(),
      valueType: keyType,
      ...import_zod_schemas.util_exports.normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...import_zod_schemas.util_exports.normalizeParams(params),
    partial: true
  });
}
function looseRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    mode: "loose",
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodMap = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodMap", (inst, def) => {
  _ensureDefaultMemoizer();
  import_zod_schemas.$ZodMap.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.mapProcessor)(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
  inst.min = (...args) => inst.check((0, import_zod_core._minSize)(...args));
  inst.nonempty = (params) => inst.check((0, import_zod_core._minSize)(1, params));
  inst.max = (...args) => inst.check((0, import_zod_core._maxSize)(...args));
  inst.size = (...args) => inst.check((0, import_zod_core._size)(...args));
});
function map(keyType, valueType, params) {
  return new ZodMap({
    type: "map",
    keyType,
    valueType,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodSet = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodSet", (inst, def) => {
  _ensureDefaultMemoizer();
  import_zod_schemas.$ZodSet.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.setProcessor)(inst, ctx, json2, params);
  inst.min = (...args) => inst.check((0, import_zod_core._minSize)(...args));
  inst.nonempty = (params) => inst.check((0, import_zod_core._minSize)(1, params));
  inst.max = (...args) => inst.check((0, import_zod_core._maxSize)(...args));
  inst.size = (...args) => inst.check((0, import_zod_core._size)(...args));
});
function set(valueType, params) {
  return new ZodSet({
    type: "set",
    valueType,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodEnum", (inst, def) => {
  import_zod_schemas.$ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.enumProcessor)(inst, ctx, json2, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...import_zod_schemas.util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...import_zod_schemas.util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
function nativeEnum(entries, params) {
  return new ZodEnum({
    type: "enum",
    entries,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodLiteral", (inst, def) => {
  import_zod_schemas.$ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.literalProcessor)(inst, ctx, json2, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodFile = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodFile", (inst, def) => {
  import_zod_schemas.$ZodFile.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.fileProcessor)(inst, ctx, json2, params);
  inst.min = (size, params) => inst.check((0, import_zod_core._minSize)(size, params));
  inst.max = (size, params) => inst.check((0, import_zod_core._maxSize)(size, params));
  inst.mime = (types, params) => inst.check((0, import_zod_core._mime)(Array.isArray(types) ? types : [types], params));
});
function file(params) {
  return (0, import_zod_core._file)(ZodFile, params);
}
var ZodTransform = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  import_zod_schemas.$ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.transformProcessor)(inst, ctx, json2, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new import_zod_schemas.$ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue) => {
      if (typeof issue === "string") {
        payload.issues.push(import_zod_schemas.util_exports.issue(issue, payload.value, def));
      } else {
        const _issue = issue;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(import_zod_schemas.util_exports.issue(_issue));
      }
    };
    const output2 = def.transform(payload.value, payload);
    if (output2 instanceof Promise) {
      return output2.then((output3) => {
        payload.value = output3;
        return payload;
      });
    }
    payload.value = output2;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodOptional", (inst, def) => {
  import_zod_schemas.$ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.optionalProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodExactOptional", (inst, def) => {
  import_zod_schemas.$ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.optionalProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodNullable", (inst, def) => {
  import_zod_schemas.$ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.nullableProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
function nullish(innerType) {
  return optional(nullable(innerType));
}
var ZodDefault = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodDefault", (inst, def) => {
  import_zod_schemas.$ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.defaultProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : import_zod_schemas.util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodPrefault", (inst, def) => {
  import_zod_schemas.$ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.prefaultProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : import_zod_schemas.util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodNonOptional", (inst, def) => {
  import_zod_schemas.$ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.nonoptionalProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodSuccess = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodSuccess", (inst, def) => {
  import_zod_schemas.$ZodSuccess.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.successProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function success(innerType) {
  return new ZodSuccess({
    type: "success",
    innerType
  });
}
var ZodCatch = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCatch", (inst, def) => {
  import_zod_schemas.$ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.catchProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : import_zod_schemas.util_exports.constantCatch(catchValue)
  });
}
var ZodNaN = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodNaN", (inst, def) => {
  import_zod_schemas.$ZodNaN.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.nanProcessor)(inst, ctx, json2, params);
});
function nan(params) {
  return (0, import_zod_core._nan)(ZodNaN, params);
}
var ZodPipe = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodPipe", (inst, def) => {
  import_zod_schemas.$ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.pipeProcessor)(inst, ctx, json2, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodCodec = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCodec", (inst, def) => {
  ZodPipe.init(inst, def);
  import_zod_schemas.$ZodCodec.init(inst, def);
});
function codec(in_, out, params) {
  return new ZodCodec({
    type: "pipe",
    in: in_,
    out,
    transform: params.decode,
    reverseTransform: params.encode
  });
}
function invertCodec(codec2) {
  const def = codec2._zod.def;
  return new ZodCodec({
    type: "pipe",
    in: def.out,
    out: def.in,
    transform: def.reverseTransform,
    reverseTransform: def.transform
  });
}
var ZodPreprocess = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  import_zod_schemas.$ZodPreprocess.init(inst, def);
});
var ZodReadonly = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodReadonly", (inst, def) => {
  import_zod_schemas.$ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.readonlyProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodTemplateLiteral = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodTemplateLiteral", (inst, def) => {
  import_zod_schemas.$ZodTemplateLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.templateLiteralProcessor)(inst, ctx, json2, params);
});
function templateLiteral(parts, params) {
  return new ZodTemplateLiteral({
    type: "template_literal",
    parts,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
}
var ZodLazy = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodLazy", (inst, def) => {
  import_zod_schemas.$ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.lazyProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodPromise = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodPromise", (inst, def) => {
  import_zod_schemas.$ZodPromise.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.promiseProcessor)(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function promise(innerType) {
  return new ZodPromise({
    type: "promise",
    innerType
  });
}
var ZodFunction = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodFunction", (inst, def) => {
  import_zod_schemas.$ZodFunction.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.functionProcessor)(inst, ctx, json2, params);
});
function _function(params) {
  return new ZodFunction({
    type: "function",
    input: Array.isArray(params?.input) ? tuple(params?.input) : params?.input ?? array(unknown()),
    output: params?.output ?? unknown()
  });
}
var ZodCustom = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodCustom", (inst, def) => {
  import_zod_schemas.$ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => (0, import_zod_core.customProcessor)(inst, ctx, json2, params);
});
function check(fn) {
  const ch = new import_zod_schemas.$ZodCheck({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return (0, import_zod_core._custom)(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return (0, import_zod_core._refine)(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return (0, import_zod_core._superRefine)(fn, params);
}
var describe2 = import_zod_core.describe;
var meta2 = import_zod_core.meta;
var ZodInstanceOf = /* @__PURE__ */ (0, import_zod_schemas.$constructor)("ZodInstanceOf", (inst, def) => {
  ZodCustom.init(inst, def);
}, {
  properties(shape, params) {
    return this.check((0, import_zod_core._properties)(shape, params));
  }
});
function _instanceof(cls, params = {}) {
  const inst = new ZodInstanceOf({
    type: "custom",
    check: "custom",
    fn: (data) => data instanceof cls,
    abort: true,
    ...import_zod_schemas.util_exports.normalizeParams(params)
  });
  inst._zod.bag.Class = cls;
  inst._zod.check = (payload) => {
    if (!(payload.value instanceof cls)) {
      payload.issues.push({
        code: "invalid_type",
        expected: cls.name,
        input: payload.value,
        inst,
        path: [...inst._zod.def.path ?? []]
      });
    }
  };
  return inst;
}
var stringbool = (...args) => (0, import_zod_core._stringbool)({
  Codec: ZodCodec,
  Boolean: ZodBoolean,
  String: ZodString
}, ...args);
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string(params), number(), boolean(), _null2(), array(jsonSchema), record(string(), jsonSchema)]);
  });
  return jsonSchema;
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}
var ZodIssueCode = {
  invalid_type: "invalid_type",
  too_big: "too_big",
  too_small: "too_small",
  invalid_format: "invalid_format",
  not_multiple_of: "not_multiple_of",
  unrecognized_keys: "unrecognized_keys",
  invalid_union: "invalid_union",
  invalid_key: "invalid_key",
  invalid_element: "invalid_element",
  invalid_value: "invalid_value",
  custom: "custom"
};
function setErrorMap(map2) {
  (0, import_zod_schemas.config)({
    customError: map2
  });
}
function getErrorMap() {
  return (0, import_zod_schemas.config)().customError;
}
var ZodFirstPartyTypeKind;
/* @__PURE__ */ (function(ZodFirstPartyTypeKind2) {
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var iso_exports = {};
(0, import_runtime.__export)(iso_exports, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date2,
  datetime: () => datetime,
  duration: () => duration,
  time: () => time
});
function datetime(params) {
  return (0, import_zod_core._isoDateTime)(ZodISODateTime, params);
}
function date2(params) {
  return (0, import_zod_core._isoDate)(ZodISODate, params);
}
function time(params) {
  return (0, import_zod_core._isoTime)(ZodISOTime, params);
}
function duration(params) {
  return (0, import_zod_core._isoDuration)(ZodISODuration, params);
}
var z = {
  ...schemas_exports,
  ...checks_exports,
  iso: iso_exports
};
var RECOGNIZED_KEYS = /* @__PURE__ */ new Set([
  // Schema identification
  "$schema",
  "$ref",
  "$defs",
  "definitions",
  // Core schema keywords
  "$id",
  "id",
  "$comment",
  "$anchor",
  "$vocabulary",
  "$dynamicRef",
  "$dynamicAnchor",
  // Type
  "type",
  "enum",
  "const",
  // Composition
  "anyOf",
  "oneOf",
  "allOf",
  "not",
  // Object
  "properties",
  "required",
  "additionalProperties",
  "patternProperties",
  "propertyNames",
  "minProperties",
  "maxProperties",
  // Array
  "items",
  "prefixItems",
  "additionalItems",
  "minItems",
  "maxItems",
  "uniqueItems",
  "contains",
  "minContains",
  "maxContains",
  // String
  "minLength",
  "maxLength",
  "pattern",
  "format",
  // Number
  "minimum",
  "maximum",
  "exclusiveMinimum",
  "exclusiveMaximum",
  "multipleOf",
  // Already handled metadata
  "description",
  "default",
  // Content
  "contentEncoding",
  "contentMediaType",
  "contentSchema",
  // Unsupported (error-throwing)
  "unevaluatedItems",
  "unevaluatedProperties",
  "if",
  "then",
  "else",
  "dependentSchemas",
  "dependentRequired",
  // OpenAPI
  "nullable",
  "readOnly"
]);
function detectVersion(schema, defaultTarget) {
  const $schema = schema.$schema;
  if ($schema === "https://json-schema.org/draft/2020-12/schema") {
    return "draft-2020-12";
  }
  if ($schema === "http://json-schema.org/draft-07/schema#") {
    return "draft-7";
  }
  if ($schema === "http://json-schema.org/draft-04/schema#") {
    return "draft-4";
  }
  return defaultTarget ?? "draft-2020-12";
}
function applyMinItems(items, minItems) {
  return items.map((item, index) => index < minItems ? item : item.optional());
}
function decodeJSONPointerSegment(segment) {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}
function resolveRef(ref, ctx) {
  if (!ref.startsWith("#")) {
    throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  }
  const path = ref.slice(1).split("/").filter(Boolean);
  if (path.length === 0) {
    return ctx.rootSchema;
  }
  const defsKey = ctx.version === "draft-2020-12" ? "$defs" : "definitions";
  if (path[0] === defsKey) {
    const key = path[1] === void 0 ? void 0 : decodeJSONPointerSegment(path[1]);
    if (!key || !ctx.defs[key]) {
      throw new Error(`Reference not found: ${ref}`);
    }
    return ctx.defs[key];
  }
  throw new Error(`Reference not found: ${ref}`);
}
function checkObjectGuards(objectSchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const value = payload.value;
    if (typeof value !== "object" || value === null || Array.isArray(value))
      return;
    const keys = Object.getOwnPropertyNames(value);
    if (guards.minProperties !== void 0 && keys.length < guards.minProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_small",
        minimum: guards.minProperties,
        inclusive: true,
        message: `Too small: expected object to have >=${guards.minProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.maxProperties !== void 0 && keys.length > guards.maxProperties) {
      payload.issues.push({
        origin: "object",
        code: "too_big",
        maximum: guards.maxProperties,
        inclusive: true,
        message: `Too big: expected object to have <=${guards.maxProperties} properties`,
        input: value,
        inst: objectSchema,
        continue: true
      });
    }
    if (guards.keySchema) {
      for (const key of keys) {
        const result = guards.keySchema.safeParse(key);
        if (result.success)
          continue;
        payload.issues.push({
          code: "invalid_key",
          origin: "record",
          issues: result.error.issues,
          input: key,
          path: [key],
          continue: true
        });
      }
    }
  });
  return guard.pipe(objectSchema);
}
function canonicalKey(value, seen) {
  if (value === null)
    return "z";
  const type = typeof value;
  if (type !== "object") {
    if (type === "number" && Number.isNaN(value))
      return null;
    const raw = String(value);
    return `${type[0]}${raw.length}:${raw}`;
  }
  if (seen.has(value))
    return null;
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      const parts2 = [];
      for (const item of value) {
        const key = canonicalKey(item, seen);
        if (key === null)
          return null;
        parts2.push(key);
      }
      return `a${parts2.length}:[${parts2.join(",")}]`;
    }
    const keys = Object.keys(value).sort();
    const parts = [];
    for (const k of keys) {
      const key = canonicalKey(value[k], seen);
      if (key === null)
        return null;
      parts.push(`${k.length}:${k}=${key}`);
    }
    return `o${parts.length}:{${parts.join(",")}}`;
  } finally {
    seen.delete(value);
  }
}
var SCHEMA_KEYWORDS = /* @__PURE__ */ new Set([
  "items",
  "prefixItems",
  "additionalItems",
  "additionalProperties",
  "contains",
  "propertyNames",
  "not",
  "if",
  "then",
  "else",
  "allOf",
  "anyOf",
  "oneOf",
  "unevaluatedItems",
  "unevaluatedProperties",
  "contentSchema"
]);
var SCHEMA_MAP_KEYWORDS = /* @__PURE__ */ new Set([
  "properties",
  "patternProperties",
  "dependentSchemas",
  "dependencies",
  "$defs",
  "definitions"
]);
function containsRef(value) {
  if (typeof value !== "object" || value === null)
    return false;
  if (Array.isArray(value))
    return value.some(containsRef);
  if (typeof value.$ref === "string")
    return true;
  return Object.entries(value).some(([key, sub]) => {
    if (SCHEMA_KEYWORDS.has(key))
      return containsRef(sub);
    if (!SCHEMA_MAP_KEYWORDS.has(key) || typeof sub !== "object" || sub === null)
      return false;
    return Object.values(sub).some(containsRef);
  });
}
function plural(n) {
  return n === 1 ? "element" : "elements";
}
function checkArrayGuards(arraySchema, guards) {
  const guard = z.transform((value) => value).check((payload) => {
    const items = payload.value;
    if (!Array.isArray(items))
      return;
    if (guards.uniqueItems === true) {
      const firstSeen = /* @__PURE__ */ new Map();
      for (let i = 0; i < items.length; i++) {
        const key = canonicalKey(items[i], /* @__PURE__ */ new Set());
        if (key === null)
          continue;
        const first = firstSeen.get(key);
        if (first === void 0) {
          firstSeen.set(key, i);
          continue;
        }
        payload.issues.push({
          code: "custom",
          message: `Array items must be unique: element at index ${i} duplicates the one at index ${first}`,
          input: items,
          path: [i],
          continue: true
        });
      }
    }
    if (guards.containsSchema) {
      const minContains = guards.minContains ?? 1;
      const ceiling = guards.maxContains !== void 0 ? guards.maxContains + 1 : Number.POSITIVE_INFINITY;
      let matches = 0;
      for (const item of items) {
        if (guards.containsSchema.safeParse(item).success && ++matches >= ceiling)
          break;
      }
      if (matches < minContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at least ${minContains} matching ${plural(minContains)}; found ${matches}`,
          input: items,
          continue: true
        });
      }
      if (guards.maxContains !== void 0 && matches > guards.maxContains) {
        payload.issues.push({
          code: "custom",
          message: `Array must contain at most ${guards.maxContains} matching ${plural(guards.maxContains)}`,
          input: items,
          continue: true
        });
      }
    }
  });
  return guard.pipe(arraySchema);
}
function getTupleRest(restSchema, ctx) {
  if (restSchema === false) {
    return void 0;
  }
  if (restSchema === void 0 || restSchema === true) {
    return z.any();
  }
  return convertSchema(restSchema, ctx);
}
var fullTime = /^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;
function convertBaseSchema(schema, ctx) {
  if (schema.not !== void 0) {
    if (typeof schema.not === "object" && Object.keys(schema.not).length === 0) {
      return z.never();
    }
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (schema.unevaluatedItems !== void 0) {
    throw new Error("unevaluatedItems is not supported");
  }
  if (schema.unevaluatedProperties !== void 0) {
    throw new Error("unevaluatedProperties is not supported");
  }
  if (schema.if !== void 0 || schema.then !== void 0 || schema.else !== void 0) {
    throw new Error("Conditional schemas (if/then/else) are not supported");
  }
  if (schema.dependentSchemas !== void 0 || schema.dependentRequired !== void 0) {
    throw new Error("dependentSchemas and dependentRequired are not supported");
  }
  if (schema.$ref) {
    const refPath = schema.$ref;
    if (ctx.refs.has(refPath)) {
      return ctx.refs.get(refPath);
    }
    if (ctx.processing.has(refPath)) {
      return z.lazy(() => {
        if (!ctx.refs.has(refPath)) {
          throw new Error(`Circular reference not resolved: ${refPath}`);
        }
        return ctx.refs.get(refPath);
      });
    }
    ctx.processing.add(refPath);
    const resolved = resolveRef(refPath, ctx);
    const zodSchema2 = convertSchema(resolved, ctx);
    ctx.refs.set(refPath, zodSchema2);
    ctx.processing.delete(refPath);
    return zodSchema2;
  }
  if (schema.enum !== void 0) {
    const enumValues = schema.enum;
    if (ctx.version === "openapi-3.0" && schema.nullable === true && enumValues.length === 1 && enumValues[0] === null) {
      return z.null();
    }
    if (enumValues.length === 0) {
      return z.never();
    }
    if (enumValues.length === 1) {
      return z.literal(enumValues[0]);
    }
    if (enumValues.every((v) => typeof v === "string")) {
      return z.enum(enumValues);
    }
    const literalSchemas = enumValues.map((v) => z.literal(v));
    if (literalSchemas.length < 2) {
      return literalSchemas[0];
    }
    return z.union([literalSchemas[0], literalSchemas[1], ...literalSchemas.slice(2)]);
  }
  if (schema.const !== void 0) {
    return z.literal(schema.const);
  }
  const type = schema.type;
  if (Array.isArray(type)) {
    const typeSchemas = type.map((t) => {
      const typeSchema = { ...schema, type: t };
      return convertBaseSchema(typeSchema, ctx);
    });
    if (typeSchemas.length === 0) {
      return z.never();
    }
    if (typeSchemas.length === 1) {
      return typeSchemas[0];
    }
    return z.union(typeSchemas);
  }
  if (!type) {
    return z.any();
  }
  let zodSchema;
  switch (type) {
    case "string": {
      let stringSchema = z.string();
      if (schema.format) {
        const format = schema.format;
        if (format === "email") {
          stringSchema = stringSchema.check(z.email());
        } else if (format === "uri" || format === "uri-reference") {
          stringSchema = stringSchema.check(z.url());
        } else if (format === "uuid" || format === "guid") {
          stringSchema = stringSchema.check(z.uuid());
        } else if (format === "date-time") {
          stringSchema = stringSchema.check(z.iso.datetime({ offset: true }));
        } else if (format === "date") {
          stringSchema = stringSchema.check(z.iso.date());
        } else if (format === "time") {
          stringSchema = stringSchema.check(z.regex(fullTime));
        } else if (format === "duration") {
          stringSchema = stringSchema.check(z.iso.duration());
        } else if (format === "hostname") {
          stringSchema = stringSchema.check(z.hostname());
        } else if (format === "ipv4") {
          stringSchema = stringSchema.check(z.ipv4());
        } else if (format === "ipv6") {
          stringSchema = stringSchema.check(z.ipv6());
        } else if (format === "mac") {
          stringSchema = stringSchema.check(z.mac());
        } else if (format === "cidr") {
          stringSchema = stringSchema.check(z.cidrv4());
        } else if (format === "cidr-v6") {
          stringSchema = stringSchema.check(z.cidrv6());
        } else if (format === "base64") {
          stringSchema = stringSchema.check(z.base64());
        } else if (format === "base64url") {
          stringSchema = stringSchema.check(z.base64url());
        } else if (format === "e164") {
          stringSchema = stringSchema.check(z.e164());
        } else if (format === "credit_card") {
          stringSchema = stringSchema.check(z.creditCard());
        } else if (format === "iban") {
          stringSchema = stringSchema.check(z.iban());
        } else if (format === "jwt") {
          stringSchema = stringSchema.check(z.jwt());
        } else if (format === "emoji") {
          stringSchema = stringSchema.check(z.emoji());
        } else if (format === "nanoid") {
          stringSchema = stringSchema.check(z.nanoid());
        } else if (format === "cuid") {
          stringSchema = stringSchema.check(z.cuid());
        } else if (format === "cuid2") {
          stringSchema = stringSchema.check(z.cuid2());
        } else if (format === "ulid") {
          stringSchema = stringSchema.check(z.ulid());
        } else if (format === "xid") {
          stringSchema = stringSchema.check(z.xid());
        } else if (format === "ksuid") {
          stringSchema = stringSchema.check(z.ksuid());
        }
      }
      if (typeof schema.minLength === "number") {
        stringSchema = stringSchema.min(schema.minLength);
      }
      if (typeof schema.maxLength === "number") {
        stringSchema = stringSchema.max(schema.maxLength);
      }
      if (schema.pattern) {
        stringSchema = stringSchema.regex(new RegExp(schema.pattern));
      }
      zodSchema = stringSchema;
      break;
    }
    case "number":
    case "integer": {
      let numberSchema = type === "integer" ? z.number().int() : z.number();
      if (typeof schema.minimum === "number" && schema.exclusiveMinimum !== true) {
        numberSchema = numberSchema.min(schema.minimum);
      }
      if (typeof schema.maximum === "number" && schema.exclusiveMaximum !== true) {
        numberSchema = numberSchema.max(schema.maximum);
      }
      if (typeof schema.exclusiveMinimum === "number") {
        numberSchema = numberSchema.gt(schema.exclusiveMinimum);
      } else if (schema.exclusiveMinimum === true && typeof schema.minimum === "number") {
        numberSchema = numberSchema.gt(schema.minimum);
      }
      if (typeof schema.exclusiveMaximum === "number") {
        numberSchema = numberSchema.lt(schema.exclusiveMaximum);
      } else if (schema.exclusiveMaximum === true && typeof schema.maximum === "number") {
        numberSchema = numberSchema.lt(schema.maximum);
      }
      if (typeof schema.multipleOf === "number") {
        numberSchema = numberSchema.multipleOf(schema.multipleOf);
      }
      zodSchema = numberSchema;
      break;
    }
    case "boolean": {
      zodSchema = z.boolean();
      break;
    }
    case "null": {
      zodSchema = z.null();
      break;
    }
    case "object": {
      const shape = {};
      const properties = schema.properties || {};
      const requiredSet = new Set(schema.required || []);
      const additionalSchema = typeof schema.additionalProperties === "object" ? convertSchema(schema.additionalProperties, ctx) : void 0;
      for (const [key, propSchema] of Object.entries(properties)) {
        const propZodSchema = convertSchema(propSchema, ctx);
        (0, import_zod_schemas.assignProp)(shape, key, requiredSet.has(key) ? propZodSchema : propZodSchema.optional());
      }
      if (schema.patternProperties) {
        const patternProps = schema.patternProperties;
        const patternKeys = Object.keys(patternProps);
        const looseRecords = [];
        for (const pattern of patternKeys) {
          const patternValue = convertSchema(patternProps[pattern], ctx);
          const keySchema = z.string().regex(new RegExp(pattern));
          looseRecords.push(z.looseRecord(keySchema, patternValue));
        }
        const schemasToIntersect = [];
        if (Object.keys(shape).length > 0) {
          schemasToIntersect.push(z.object(shape).passthrough());
        }
        schemasToIntersect.push(...looseRecords);
        if (schemasToIntersect.length === 0) {
          zodSchema = z.object({}).passthrough();
        } else if (schemasToIntersect.length === 1) {
          zodSchema = schemasToIntersect[0];
        } else {
          let result = z.intersection(schemasToIntersect[0], schemasToIntersect[1]);
          for (let i = 2; i < schemasToIntersect.length; i++) {
            result = z.intersection(result, schemasToIntersect[i]);
          }
          zodSchema = result;
        }
        if (schema.additionalProperties === false) {
          const propertyKeys = Object.keys(shape);
          const patterns = patternKeys.map((p) => new RegExp(p));
          const basePatternSchema = zodSchema;
          zodSchema = zodSchema.check((payload) => {
            if (!(0, import_zod_schemas.isPlainObject)(payload.value))
              return;
            const unrecognized = [];
            for (const key of Object.keys(payload.value)) {
              if (propertyKeys.includes(key))
                continue;
              if (patterns.some((regex) => regex.test(key)))
                continue;
              unrecognized.push(key);
            }
            if (unrecognized.length) {
              payload.issues.push({
                code: "unrecognized_keys",
                keys: unrecognized,
                input: payload.value,
                inst: basePatternSchema
              });
            }
          });
        }
      } else {
        const objectSchema = z.object(shape);
        if (schema.additionalProperties === false) {
          zodSchema = objectSchema.strict();
        } else if (additionalSchema) {
          zodSchema = objectSchema.catchall(additionalSchema);
        } else {
          zodSchema = objectSchema.passthrough();
        }
      }
      const hasKeyGuard = schema.propertyNames !== void 0 && schema.propertyNames !== true;
      const minProperties = typeof schema.minProperties === "number" ? schema.minProperties : void 0;
      const maxProperties = typeof schema.maxProperties === "number" ? schema.maxProperties : void 0;
      if (hasKeyGuard || minProperties !== void 0 || maxProperties !== void 0) {
        let keySchema;
        if (hasKeyGuard) {
          const keyJSONSchema = typeof schema.propertyNames === "object" && schema.propertyNames.type === void 0 ? { type: "string", ...schema.propertyNames } : schema.propertyNames;
          keySchema = convertSchema(keyJSONSchema, ctx);
        }
        zodSchema = checkObjectGuards(zodSchema, { keySchema, minProperties, maxProperties });
      }
      break;
    }
    case "array": {
      const prefixItems = schema.prefixItems;
      const items = schema.items;
      if (prefixItems && Array.isArray(prefixItems)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = prefixItems.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = !Array.isArray(items) ? getTupleRest(items, ctx) : void 0;
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (Array.isArray(items)) {
        const minItems = typeof schema.minItems === "number" ? schema.minItems : 0;
        const tupleItems = items.map((item) => convertSchema(item, ctx));
        const positionalItems = applyMinItems(tupleItems, minItems);
        const rest = getTupleRest(schema.additionalItems, ctx);
        const tupleSchema = z.tuple(positionalItems);
        zodSchema = rest ? tupleSchema.rest(rest) : tupleSchema;
        if (typeof schema.minItems === "number") {
          zodSchema = zodSchema.check(z.minLength(schema.minItems));
        }
        if (typeof schema.maxItems === "number") {
          zodSchema = zodSchema.check(z.maxLength(schema.maxItems));
        }
      } else if (items !== void 0) {
        const element = convertSchema(items, ctx);
        let arraySchema = z.array(element);
        if (typeof schema.minItems === "number") {
          arraySchema = arraySchema.min(schema.minItems);
        }
        if (typeof schema.maxItems === "number") {
          arraySchema = arraySchema.max(schema.maxItems);
        }
        zodSchema = arraySchema;
      } else {
        zodSchema = z.array(z.any());
      }
      if (schema.uniqueItems === true || schema.contains !== void 0) {
        zodSchema = checkArrayGuards(zodSchema, {
          uniqueItems: schema.uniqueItems === true,
          containsSchema: schema.contains !== void 0 ? convertSchema(schema.contains, ctx) : void 0,
          minContains: typeof schema.minContains === "number" ? schema.minContains : void 0,
          maxContains: typeof schema.maxContains === "number" ? schema.maxContains : void 0
        });
      }
      break;
    }
    default:
      throw new Error(`Unsupported type: ${type}`);
  }
  return zodSchema;
}
function convertSchema(schema, ctx) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let baseSchema = convertBaseSchema(schema, ctx);
  const hasExplicitType = schema.type || schema.enum !== void 0 || schema.const !== void 0;
  if (schema.anyOf && Array.isArray(schema.anyOf)) {
    const options = schema.anyOf.map((s) => convertSchema(s, ctx));
    const anyOfUnion = z.union(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, anyOfUnion) : anyOfUnion;
  }
  if (schema.oneOf && Array.isArray(schema.oneOf)) {
    const options = schema.oneOf.map((s) => convertSchema(s, ctx));
    const oneOfUnion = z.xor(options);
    baseSchema = hasExplicitType ? z.intersection(baseSchema, oneOfUnion) : oneOfUnion;
  }
  if (schema.allOf && Array.isArray(schema.allOf)) {
    if (schema.allOf.length === 0) {
      baseSchema = hasExplicitType ? baseSchema : z.any();
    } else {
      let result = hasExplicitType ? baseSchema : convertSchema(schema.allOf[0], ctx);
      const startIdx = hasExplicitType ? 0 : 1;
      for (let i = startIdx; i < schema.allOf.length; i++) {
        result = z.intersection(result, convertSchema(schema.allOf[i], ctx));
      }
      baseSchema = result;
    }
  }
  if (schema.nullable === true && ctx.version === "openapi-3.0") {
    baseSchema = z.nullable(baseSchema);
  }
  if (schema.readOnly === true) {
    baseSchema = z.readonly(baseSchema);
  }
  if (schema.default !== void 0) {
    baseSchema = baseSchema.default(schema.default);
  }
  const extraMeta = {};
  const coreMetadataKeys = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const key of coreMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  const contentMetadataKeys = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const key of contentMetadataKeys) {
    if (key in schema) {
      extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "object" && schema.$ref === void 0) {
    if (schema.propertyNames !== void 0 && !containsRef(schema.propertyNames)) {
      extraMeta.propertyNames = schema.propertyNames;
    }
    for (const key of ["minProperties", "maxProperties"]) {
      if (schema[key] !== void 0)
        extraMeta[key] = schema[key];
    }
  }
  if (schema.type === "array" && schema.$ref === void 0) {
    if (schema.contains !== void 0 && !containsRef(schema.contains)) {
      extraMeta.contains = schema.contains;
    }
    for (const key of ["uniqueItems", "minContains", "maxContains"]) {
      if (schema[key] !== void 0)
        extraMeta[key] = schema[key];
    }
  }
  for (const key of Object.keys(schema)) {
    if (!RECOGNIZED_KEYS.has(key)) {
      (0, import_zod_schemas.assignProp)(extraMeta, key, schema[key]);
    }
  }
  if (Object.keys(extraMeta).length > 0) {
    ctx.registry.add(baseSchema, extraMeta);
  }
  if (schema.description) {
    baseSchema = baseSchema.describe(schema.description);
  }
  return baseSchema;
}
function fromJSONSchema(schema, params) {
  if (typeof schema === "boolean") {
    return schema ? z.any() : z.never();
  }
  let normalized;
  try {
    normalized = JSON.parse(JSON.stringify(schema));
  } catch {
    throw new Error("fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas");
  }
  const version = detectVersion(normalized, params?.defaultTarget);
  const defs = normalized.$defs || normalized.definitions || {};
  const ctx = {
    version,
    defs,
    refs: /* @__PURE__ */ new Map(),
    processing: /* @__PURE__ */ new Set(),
    rootSchema: normalized,
    registry: params?.registry ?? import_zod_core.globalRegistry
  };
  return convertSchema(normalized, ctx);
}
var RESOLVING = /* @__PURE__ */ Symbol("z.visit/resolving");
function visit(schema, fnOrHandlers) {
  const fn = typeof fnOrHandlers === "function" ? fnOrHandlers : (node, rewritten) => {
    const h = fnOrHandlers[node._zod.def.type];
    return h ? h(node, rewritten) : node;
  };
  const cache = /* @__PURE__ */ new Map();
  function run(s) {
    const cached = cache.get(s);
    if (cached === RESOLVING) {
      return new import_zod_schemas.$ZodLazy({
        type: "lazy",
        getter: () => cache.get(s)
      });
    }
    if (cached !== void 0)
      return cached;
    cache.set(s, RESOLVING);
    const inner = mapInner(s);
    const mapped = fn(inner, inner !== s);
    cache.set(s, mapped);
    return mapped;
  }
  function mapInner(s) {
    const def = s._zod.def;
    const kind = def.type;
    switch (kind) {
      case "object": {
        const oldShape = def.shape;
        const keys = Object.keys(oldShape);
        let changed = false;
        const newShape = {};
        for (const k of keys) {
          const mapped = run(oldShape[k]);
          if (mapped !== oldShape[k])
            changed = true;
          newShape[k] = mapped;
        }
        let newCatchall = def.catchall;
        if (def.catchall) {
          newCatchall = run(def.catchall);
          if (newCatchall !== def.catchall)
            changed = true;
        }
        return changed ? (0, import_zod_schemas.clone)(s, { ...def, shape: newShape, catchall: newCatchall }) : s;
      }
      case "array": {
        const mapped = run(def.element);
        return mapped === def.element ? s : (0, import_zod_schemas.clone)(s, { ...def, element: mapped });
      }
      case "tuple": {
        const oldItems = def.items;
        let changed = false;
        const newItems = [];
        for (const item of oldItems) {
          const mapped = run(item);
          if (mapped !== item)
            changed = true;
          newItems.push(mapped);
        }
        let newRest = def.rest;
        if (def.rest) {
          newRest = run(def.rest);
          if (newRest !== def.rest)
            changed = true;
        }
        return changed ? (0, import_zod_schemas.clone)(s, { ...def, items: newItems, rest: newRest }) : s;
      }
      case "record":
      case "map": {
        const newKey = run(def.keyType);
        const newVal = run(def.valueType);
        return newKey === def.keyType && newVal === def.valueType ? s : (0, import_zod_schemas.clone)(s, { ...def, keyType: newKey, valueType: newVal });
      }
      case "set": {
        const newVal = run(def.valueType);
        return newVal === def.valueType ? s : (0, import_zod_schemas.clone)(s, { ...def, valueType: newVal });
      }
      case "union": {
        const oldOptions = def.options;
        let changed = false;
        const newOptions = [];
        for (const opt of oldOptions) {
          const mapped = run(opt);
          if (mapped !== opt)
            changed = true;
          newOptions.push(mapped);
        }
        return changed ? (0, import_zod_schemas.clone)(s, { ...def, options: newOptions }) : s;
      }
      case "intersection": {
        const newLeft = run(def.left);
        const newRight = run(def.right);
        return newLeft === def.left && newRight === def.right ? s : (0, import_zod_schemas.clone)(s, { ...def, left: newLeft, right: newRight });
      }
      case "optional":
      case "nullable":
      case "default":
      case "prefault":
      case "catch":
      case "readonly":
      case "nonoptional":
      case "promise":
      case "success": {
        const newInner = run(def.innerType);
        return newInner === def.innerType ? s : (0, import_zod_schemas.clone)(s, { ...def, innerType: newInner });
      }
      case "pipe": {
        const newIn = run(def.in);
        const newOut = run(def.out);
        return newIn === def.in && newOut === def.out ? s : (0, import_zod_schemas.clone)(s, { ...def, in: newIn, out: newOut });
      }
      case "function": {
        const newInput = run(def.input);
        const newOutput = run(def.output);
        return newInput === def.input && newOutput === def.output ? s : (0, import_zod_schemas.clone)(s, { ...def, input: newInput, output: newOutput });
      }
      case "lazy": {
        const original = def.getter;
        const { _cachedInner, ...rest } = def;
        return (0, import_zod_schemas.clone)(s, { ...rest, getter: () => run(original()) });
      }
      // A leaf by choice: `parts` are regex fragments, not data positions.
      case "template_literal":
      // Leaves.
      case "string":
      case "number":
      case "int":
      case "boolean":
      case "bigint":
      case "symbol":
      case "undefined":
      case "null":
      case "void":
      case "never":
      case "any":
      case "unknown":
      case "date":
      case "nan":
      case "enum":
      case "literal":
      case "file":
      case "transform":
      case "custom":
        return s;
      default: {
        kind;
        return s;
      }
    }
  }
  return run(schema);
}
function deepPartial(schema) {
  return visit(schema, {
    object: (s) => s.partial(),
    // Every partialed option now admits `undefined`, which the constructor rejects as a duplicate.
    union: (s) => {
      const def = s._zod.def;
      return def.discriminator === void 0 ? s : union(def.options);
    }
  });
}
function withChecks(side, checks) {
  if (!checks?.length)
    return side;
  const def = side._zod.def;
  return (0, import_zod_schemas.clone)(side, (0, import_zod_schemas.mergeDefs)(def, { checks: [...def.checks ?? [], ...checks] }), { parent: true });
}
function outSide(def) {
  return withChecks(def.out, def.checks);
}
function inSide(def) {
  return def.in._zod.traits.has("$ZodTransform") ? outSide(def) : def.in;
}
function input(schema) {
  return visit(schema, {
    pipe: (s) => inSide(s._zod.def),
    // A default value belongs to the output side, so a rewritten inner type leaves it stranded. `.default()` widens the declared input type with `undefined`, and `optional` is what carries that across.
    default: (s, rewritten) => rewritten ? optional(s._zod.def.innerType) : s,
    // A catch value is output-side too, but `.catch()` leaves the declared input type alone, so the inner schema stands on its own.
    catch: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}
function output(schema) {
  return visit(schema, {
    pipe: (s) => outSide(s._zod.def),
    // A prefault value is fed through the schema, which makes it input-side, so a rewritten inner type leaves it stranded.
    prefault: (s, rewritten) => rewritten ? s._zod.def.innerType : s
  });
}
var coerce_exports = {};
(0, import_runtime.__export)(coerce_exports, {
  bigint: () => bigint2,
  boolean: () => boolean2,
  date: () => date3,
  number: () => number2,
  string: () => string2
});
function string2(params) {
  return (0, import_zod_core._coercedString)(ZodString, params);
}
function number2(params) {
  return (0, import_zod_core._coercedNumber)(ZodNumber, params);
}
function boolean2(params) {
  return (0, import_zod_core._coercedBoolean)(ZodBoolean, params);
}
function bigint2(params) {
  return (0, import_zod_core._coercedBigint)(ZodBigInt, params);
}
function date3(params) {
  return (0, import_zod_core._coercedDate)(ZodDate, params);
}

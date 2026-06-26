import type {
  AdicionarMoveAoMovesetSpeciesRequest,
  CriarMoveRequest,
  CriarSpeciesRequest,
  ListMovesParams,
  PageParams,
} from "./types";

export class ApiValidationError extends Error {
  readonly details: string[];

  constructor(details: string[]) {
    super(details[0] ?? "Dados invalidos.");
    this.name = "ApiValidationError";
    this.details = details;
  }
}

function assertValid(condition: boolean, details: string[]) {
  if (!condition) throw new ApiValidationError(details);
}

export function validatePositiveId(value: number, label = "id") {
  assertValid(Number.isInteger(value) && value > 0, [`${label} deve ser maior que 0.`]);
}

export function validatePageParams(params: PageParams) {
  const details: string[] = [];
  if (params.pagina != null && (!Number.isInteger(params.pagina) || params.pagina < 0)) {
    details.push("pagina deve ser maior ou igual a 0.");
  }
  if (params.tamanho != null && (!Number.isInteger(params.tamanho) || params.tamanho < 1)) {
    details.push("tamanho deve ser maior ou igual a 1.");
  }
  assertValid(details.length === 0, details);
}

export function validateCriarSpeciesRequest(body: CriarSpeciesRequest) {
  const details: string[] = [];
  if (!Number.isInteger(body.pokedexNumber) || body.pokedexNumber < 1) {
    details.push("pokedexNumber deve ser maior ou igual a 1.");
  }
  const stats = [
    ["baseHp", body.baseHp],
    ["baseAttack", body.baseAttack],
    ["baseDefense", body.baseDefense],
    ["baseSpecialAttack", body.baseSpecialAttack],
    ["baseSpecialDefense", body.baseSpecialDefense],
    ["baseSpeed", body.baseSpeed],
  ] as const;
  stats.forEach(([label, value]) => {
    if (!Number.isFinite(value) || value < 0) details.push(`${label} deve ser maior ou igual a 0.`);
  });
  assertValid(details.length === 0, details);
}

export function validateCriarMoveRequest(body: CriarMoveRequest) {
  const details: string[] = [];
  if (body.power != null && (!Number.isFinite(body.power) || body.power < 0)) {
    details.push("power deve ser maior ou igual a 0.");
  }
  if (body.accuracy != null && (!Number.isFinite(body.accuracy) || body.accuracy < 1 || body.accuracy > 100)) {
    details.push("accuracy deve estar entre 1 e 100.");
  }
  if (!Number.isFinite(body.pp) || body.pp < 1) {
    details.push("pp deve ser maior ou igual a 1.");
  }
  assertValid(details.length === 0, details);
}

export function validateListMovesParams(params: ListMovesParams) {
  validatePageParams(params);
  assertValid(!(params.type && params.category), [
    "Nao envie type e category juntos no GET /api/moves.",
  ]);
}

export function validateAdicionarMoveRequest(body: AdicionarMoveAoMovesetSpeciesRequest) {
  const details: string[] = [];
  if (!Number.isInteger(body.moveId) || body.moveId < 1) details.push("moveId deve ser maior que 0.");
  if (body.levelLearnedAt != null && (!Number.isFinite(body.levelLearnedAt) || body.levelLearnedAt <= 0)) {
    details.push("levelLearnedAt deve ser positivo.");
  }
  if (body.learnMethod === "LEVEL_UP" && (body.levelLearnedAt == null || body.levelLearnedAt <= 0)) {
    details.push("levelLearnedAt e obrigatorio e positivo quando learnMethod for LEVEL_UP.");
  }
  assertValid(details.length === 0, details);
}

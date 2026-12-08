export const purposes = { comprar: 'Comprar', alugar: 'Alugar' } as const;

export const places = {
  'santa-cruz-da-serra': 'Santa Cruz da Serra',
  'parque-eldorado': 'Parque Eldorado',
  'jardim-primavera': 'Jardim Primavera',
  gramacho: 'Gramacho',
  'vila-maria-helena': 'Vila Maria Helena',
  'parque-equitativa': 'Parque Equitativa',
  'parque-paulista': 'Parque Paulista',
  xerem: 'Xerém',
} as const;

export const kinds = {
  apartamento: 'Apartamento',
  casa: 'Casa',
  sobrado: 'Sobrado',
  'casa-em-vila': 'Casa em vila',
} as const;

export const orders = {
  recentes: 'Mais recentes',
  'menor-preco': 'Menor preço',
  'maior-preco': 'Maior preço',
} as const;

export type Purpose = keyof typeof purposes;
export type Place = keyof typeof places;
export type Kind = keyof typeof kinds;
export type Order = keyof typeof orders;

export interface Search {
  finalidade: Purpose;
  localidade?: Place;
  tipo?: Kind;
  precoMin?: number;
  precoMax?: number;
  ordenacao: Order;
}

export interface ListingIndex {
  finalidade: Purpose;
  localidade: Place;
  tipo: Kind;
  preco: number;
  publicadoEm: string;
}

export interface Listing extends ListingIndex {
  id: string;
  codigo: string;
  slug: string;
  titulo: string;
  destaque?: boolean;
  status: 'disponivel' | 'indisponivel';
  demonstrativo: boolean;
  descricao: string;
  fotos: { src: string; alt: string; ilustrativa?: boolean }[];
  area?: number;
  quartos?: number;
  banheiros?: number;
  vagas?: number;
  condominio?: number;
}

export const catalogPath = '/propriedades';

function validKey<T extends object>(options: T, value: string | null): (keyof T & string) | undefined {
  if (value && Object.hasOwn(options, value)) return value as keyof T & string;
}

function urlPrice(value: string | null): number | undefined {
  if (value && /^\d+$/.test(value) && Number.isSafeInteger(Number(value))) return Number(value);
}

export function parseSearch(params: URLSearchParams): Search {
  const precoMin = urlPrice(params.get('precoMin'));
  const precoMax = urlPrice(params.get('precoMax'));
  const inverted = precoMin !== undefined && precoMax !== undefined && precoMin > precoMax;
  return {
    finalidade: validKey(purposes, params.get('finalidade')) ?? 'comprar',
    localidade: validKey(places, params.get('localidade')),
    tipo: validKey(kinds, params.get('tipo')),
    precoMin: inverted ? undefined : precoMin,
    precoMax: inverted ? undefined : precoMax,
    ordenacao: validKey(orders, params.get('ordenacao')) ?? 'recentes',
  };
}

export function catalogHref(search: Search): string {
  const params = new URLSearchParams({ finalidade: search.finalidade });
  for (const field of ['localidade', 'tipo', 'precoMin', 'precoMax'] as const) {
    if (search[field] !== undefined) params.set(field, String(search[field]));
  }
  if (search.ordenacao !== 'recentes') params.set('ordenacao', search.ordenacao);
  return `${catalogPath}?${params}`;
}

export function matchesSearch(listing: ListingIndex, search: Search): boolean {
  return listing.finalidade === search.finalidade
    && (!search.localidade || listing.localidade === search.localidade)
    && (!search.tipo || listing.tipo === search.tipo)
    && (search.precoMin === undefined || listing.preco >= search.precoMin)
    && (search.precoMax === undefined || listing.preco <= search.precoMax);
}

export function sortListings(first: ListingIndex, second: ListingIndex, order: Order): number {
  if (order === 'menor-preco') return first.preco - second.preco;
  if (order === 'maior-preco') return second.preco - first.preco;
  return second.publicadoEm.localeCompare(first.publicadoEm);
}

export function normalizePlace(value: string) {
  return value.trim().normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ');
}

export function placeFromLabel(value: string): Place | undefined {
  return (Object.keys(places) as Place[]).find((place) => normalizePlace(places[place]) === normalizePlace(value));
}

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency', currency: 'BRL',
});
const wholeCurrency = new Intl.NumberFormat('pt-BR', {
  style: 'currency', currency: 'BRL', maximumFractionDigits: 0,
});
const digits = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });

export function formatPrice(cents: number): string {
  return (cents % 100 === 0 ? wholeCurrency : currency).format(cents / 100);
}

export function formatAmount(cents: number): string {
  return digits.format(cents / 100);
}

// An empty bound is optional. NaN represents a value the field cannot accept.
export function parseAmount(input: string): number | undefined {
  const raw = input.trim().replace(/^R\$\s*/, '');
  if (!raw) return input.trim() ? NaN : undefined;
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(raw)) return NaN;
  const [reais, cents = ''] = raw.replaceAll('.', '').split(',');
  const total = Number(reais) * 100 + Number(cents.padEnd(2, '0'));
  return Number.isSafeInteger(total) ? total : NaN;
}

import type { Listing } from '../lib/catalog';

const casa = { src: '/media/casa.webp', alt: 'Fachada térrea com jardim e acabamento em pedra', ilustrativa: true };
const apartamento = { src: '/media/apartamento.webp', alt: 'Edifício residencial com fachada clara e detalhes terracota', ilustrativa: true };
const sobrado = { src: '/media/sobrado.webp', alt: 'Sobrado com varanda e jardim tropical', ilustrativa: true };
const sala = { src: '/media/sala.webp', alt: 'Sala com sofá claro, janela ampla e vista para o jardim', ilustrativa: true };

const allListings: Listing[] = [
  {
    id: '1', codigo: 'DI-001', slug: 'casa-com-jardim-santa-cruz-da-serra',
    titulo: 'Casa com jardim em Santa Cruz da Serra',
    finalidade: 'comprar', localidade: 'santa-cruz-da-serra', tipo: 'casa',
    preco: 48500000, publicadoEm: '2026-11-12', status: 'disponivel', destaque: true, demonstrativo: true,
    descricao: 'Casa térrea com ambientes integrados e área externa. A sala se abre para o jardim, e a planta valoriza a circulação entre as áreas sociais e os quartos.',
    fotos: [casa, sala], area: 112, quartos: 3, banheiros: 2, vagas: 2,
  },
  {
    id: '2', codigo: 'DI-002', slug: 'apartamento-jardim-primavera',
    titulo: 'Apartamento em Jardim Primavera',
    finalidade: 'comprar', localidade: 'jardim-primavera', tipo: 'apartamento',
    preco: 29500000, publicadoEm: '2026-11-10', status: 'disponivel', destaque: true, demonstrativo: true,
    descricao: 'Apartamento de dois quartos, com sala de estar iluminada, cozinha independente e uma vaga de garagem.',
    fotos: [apartamento], area: 64, quartos: 2, banheiros: 1, vagas: 1, condominio: 41000,
  },
  {
    id: '3', codigo: 'DI-003', slug: 'sobrado-com-varanda-xerem',
    titulo: 'Sobrado com varanda em Xerém',
    finalidade: 'alugar', localidade: 'xerem', tipo: 'sobrado',
    preco: 235000, publicadoEm: '2026-11-08', status: 'disponivel', destaque: true, demonstrativo: true,
    descricao: 'Sobrado com varanda no pavimento superior e jardim na entrada. A área social fica no térreo e os quartos no segundo pavimento.',
    fotos: [sobrado, sala], area: 98, quartos: 3, banheiros: 2, vagas: 1,
  },
  {
    id: '4', codigo: 'DI-004', slug: 'casa-terrea-parque-eldorado',
    titulo: 'Casa térrea no Parque Eldorado',
    finalidade: 'comprar', localidade: 'parque-eldorado', tipo: 'casa',
    preco: 34900000, publicadoEm: '2026-11-06', status: 'disponivel', demonstrativo: true,
    descricao: 'Casa térrea de dois quartos com sala de estar, cozinha e quintal nos fundos.',
    fotos: [casa], area: 89, quartos: 2, banheiros: 1, vagas: 1,
  },
  {
    id: '5', codigo: 'DI-005', slug: 'apartamento-gramacho',
    titulo: 'Apartamento no Gramacho',
    finalidade: 'alugar', localidade: 'gramacho', tipo: 'apartamento',
    preco: 155000, publicadoEm: '2026-11-04', status: 'disponivel', demonstrativo: true,
    descricao: 'Apartamento compacto, com dois quartos, sala iluminada e área de serviço.',
    fotos: [apartamento], area: 55, quartos: 2, banheiros: 1, condominio: 32000,
  },
  {
    id: '6', codigo: 'DI-006', slug: 'casa-em-vila-vila-maria-helena',
    titulo: 'Casa em vila na Vila Maria Helena',
    finalidade: 'alugar', localidade: 'vila-maria-helena', tipo: 'casa-em-vila',
    preco: 125000, publicadoEm: '2026-11-02', status: 'disponivel', demonstrativo: true,
    descricao: 'Casa em vila com dois quartos, sala e cozinha. O imóvel tem entrada independente.',
    fotos: [], area: 58, quartos: 2, banheiros: 1,
  },
  {
    id: '7', codigo: 'DI-007', slug: 'sobrado-parque-equitativa',
    titulo: 'Sobrado no Parque Equitativa',
    finalidade: 'comprar', localidade: 'parque-equitativa', tipo: 'sobrado',
    preco: 53000000, publicadoEm: '2026-10-29', status: 'disponivel', demonstrativo: true,
    descricao: 'Sobrado de três quartos com varanda no piso superior e espaço para dois carros.',
    fotos: [sobrado], area: 126, quartos: 3, banheiros: 2, vagas: 2,
  },
  {
    id: '8', codigo: 'DI-008', slug: 'casa-parque-paulista',
    titulo: 'Casa no Parque Paulista',
    finalidade: 'alugar', localidade: 'parque-paulista', tipo: 'casa',
    preco: 185000, publicadoEm: '2026-10-25', status: 'indisponivel', demonstrativo: true,
    descricao: 'Casa térrea com área externa.',
    fotos: [casa],
  },
  {
    id: '9', codigo: 'DI-009', slug: 'casa-terrea-xerem',
    titulo: 'Casa térrea em Xerém',
    finalidade: 'alugar', localidade: 'xerem', tipo: 'casa',
    preco: 210000, publicadoEm: '2026-10-22', status: 'disponivel', demonstrativo: true,
    descricao: 'Casa de dois quartos com área externa e ambientes iluminados.',
    fotos: [casa], area: 80, quartos: 2, banheiros: 1, vagas: 1,
  },
];

export function getListings() {
  return allListings.filter((listing) => listing.status === 'disponivel');
}

export function getFeaturedListings() {
  return getListings().filter((listing) => listing.destaque).slice(0, 3);
}

export function getListingPages() {
  return allListings.map((listing) => ({ params: { slug: listing.slug }, props: { listing } }));
}

export function getPriceLimits() {
  const getLimit = (purpose: Listing['finalidade'], increment: number) => {
    const prices = getListings().filter((listing) => listing.finalidade === purpose).map((listing) => listing.preco);
    if (prices.length < 2 || Math.min(...prices) === Math.max(...prices)) return 0;
    return Math.ceil(Math.max(...prices) / increment) * increment;
  };
  return { comprar: getLimit('comprar', 5000000), alugar: getLimit('alugar', 50000) };
}

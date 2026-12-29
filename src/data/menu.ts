import type { AcaiSizeOption, MenuCategory, ProductItem } from '../types/order';

/**
 * =============================================================================
 * CONFIGURAÇÃO DO ESTABELECIMENTO (DADOS FICTÍCIOS PARA DEMONSTRAÇÃO)
 * Substitua os valores abaixo pelos dados reais da açaiteria antes de publicar.
 * =============================================================================
 */
export const STORE_CONFIG = {
  brandName: 'AÇAÍÊ',
  tagline: 'Cardápio digital demonstrativo',
  // PLACEHOLDER FICTÍCIO: substitua pelo número real no formato DDI + DDD + número (somente dígitos)
  whatsappNumber: '5500000000000',
  whatsappDisplay: '(00) 00000-0000 (exemplo)',
  // Taxa de entrega fictícia — defina 0 para entrega grátis ou ajuste conforme bairro
  deliveryFee: 0,
  deliveryEstimate: '30 a 45 min',
  pickupEstimate: '15 a 20 min',
  address: {
    street: 'Rua das Jabuticabeiras, 420 — Jardim Primavera',
    cityState: 'Cidade Exemplo — SP',
    note: 'Endereço fictício para demonstração',
  },
  hours: [
    { days: 'Terça a sexta', time: '14h às 22h' },
    { days: 'Sábados e domingos', time: '13h às 23h' },
    { days: 'Segunda-feira', time: 'Fechado' },
  ],
  socials: [
    {
      label: 'Instagram',
      handle: '@acaie.demo',
      href: '#informacoes',
      isDemo: true,
    },
    {
      label: 'TikTok',
      handle: '@acaie.demo',
      href: '#informacoes',
      isDemo: true,
    },
  ],
};

/** Imagem principal do Hero */
export const HERO_IMAGE = '/src/assets/images/hero_acai_bowl_1798475539453.jpg';

/** Categorias do filtro principal */
export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'monte', label: 'Monte seu açaí' },
  { id: 'especiais', label: 'Combinações' },
  { id: 'cremes', label: 'Cremes' },
  { id: 'acompanhamentos', label: 'Acompanhamentos' },
  { id: 'bebidas', label: 'Bebidas' },
];

/** Opções de tamanho — "Monte seu açaí" */
export const ACAI_SIZES: AcaiSizeOption[] = [
  {
    id: 'acai-300',
    label: 'Açaí 300 ml',
    ml: 300,
    basePrice: 16.9,
    freeToppingsLimit: 3,
    description: 'Base de açaí tradicional cremoso. Escolha até 3 acompanhamentos grátis.',
    artwork: 'cup-300',
  },
  {
    id: 'acai-500',
    label: 'Açaí 500 ml',
    ml: 500,
    basePrice: 23.9,
    freeToppingsLimit: 4,
    description: 'Nosso tamanho mais pedido. Escolha até 4 acompanhamentos grátis.',
    artwork: 'cup-500',
    highlight: 'Mais pedido',
  },
  {
    id: 'acai-700',
    label: 'Açaí 700 ml',
    ml: 700,
    basePrice: 29.9,
    freeToppingsLimit: 5,
    description: 'Para matar a vontade de verdade. Escolha até 5 acompanhamentos grátis.',
    artwork: 'cup-700',
  },
];

/** Combinações especiais da casa */
export const SPECIAL_COMBOS: ProductItem[] = [
  {
    id: 'combo-tropical',
    name: 'Açaí Tropical',
    category: 'especiais',
    description: 'Açaí, morango, banana, granola e leite condensado.',
    price: 22.9,
    image: '/src/assets/images/acai_tropical_1798475539262.jpg',
    artwork: 'photo',
    highlight: 'Clássico da casa',
  },
  {
    id: 'combo-choco-lovers',
    name: 'Açaí Choco Lovers',
    category: 'especiais',
    description: 'Açaí, creme de chocolate, leite em pó, gotas de chocolate e morango.',
    price: 25.9,
    image: '/src/assets/images/acai_choco_lovers_1798475539658.jpg',
    artwork: 'photo',
    highlight: 'Favorito doce',
  },
  {
    id: 'combo-ninho',
    name: 'Açaí Ninho',
    category: 'especiais',
    description: 'Açaí, creme de leite em pó, leite condensado e morangos.',
    price: 24.9,
    image: '/src/assets/images/acai_ninho_1798475541569.jpg',
    artwork: 'photo',
    highlight: 'Mais cremoso',
  },
  {
    id: 'combo-pacoca',
    name: 'Açaí Paçoca',
    category: 'especiais',
    description: 'Açaí, paçoca triturada, leite em pó e creme de amendoim.',
    price: 23.9,
    image: '/src/assets/images/acai_pacoca_1798475541161.jpg',
    artwork: 'photo',
  },
  {
    id: 'combo-power',
    name: 'Açaí Power',
    category: 'especiais',
    description: 'Açaí, banana, granola, pasta de amendoim e mel.',
    price: 24.9,
    image: '/src/assets/images/acai_power_1798475540010.jpg',
    artwork: 'photo',
    highlight: 'Energia natural',
  },
];

/** Cremes (vendidos à parte e também disponíveis na montagem) */
export const CREMES: ProductItem[] = [
  {
    id: 'creme-ninho',
    name: 'Creme de Ninho',
    shortLabel: 'Ninho',
    category: 'cremes',
    description: 'Creme aerado e suave feito com leite em pó.',
    price: 5.0,
    artwork: 'creme-ninho',
  },
  {
    id: 'creme-morango',
    name: 'Creme de Morango',
    shortLabel: 'Morango',
    category: 'cremes',
    description: 'Cremosidade leve com sabor adocicado de morango.',
    price: 5.0,
    artwork: 'creme-morango',
  },
  {
    id: 'creme-chocolate',
    name: 'Creme de Chocolate',
    shortLabel: 'Chocolate',
    category: 'cremes',
    description: 'Creme aveludado de chocolate meio amargo.',
    price: 5.0,
    artwork: 'creme-chocolate',
  },
  {
    id: 'creme-avela',
    name: 'Creme de Avelã',
    shortLabel: 'Avelã',
    category: 'cremes',
    description: 'Creme encorpado de avelã com cacau.',
    price: 6.0,
    artwork: 'creme-avela',
    highlight: 'Especial',
  },
  {
    id: 'creme-amendoim',
    name: 'Creme de Amendoim',
    shortLabel: 'Amendoim',
    category: 'cremes',
    description: 'Creme suave de amendoim torrado na medida certa.',
    price: 5.0,
    artwork: 'creme-amendoim',
  },
];

/** Acompanhamentos (grátis dentro da cota do tamanho escolhido, ou extras pagos) */
export const TOPPINGS: ProductItem[] = [
  {
    id: 'top-morango',
    name: 'Morango',
    category: 'acompanhamentos',
    description: 'Morangos frescos fatiados na hora.',
    price: 3.0,
    artwork: 'top-morango',
  },
  {
    id: 'top-banana',
    name: 'Banana',
    category: 'acompanhamentos',
    description: 'Rodelas de banana fresca e docinha.',
    price: 2.0,
    artwork: 'top-banana',
  },
  {
    id: 'top-granola',
    name: 'Granola',
    category: 'acompanhamentos',
    description: 'Mistura crocante de aveia, castanhas e mel.',
    price: 2.0,
    artwork: 'top-granola',
  },
  {
    id: 'top-leite-po',
    name: 'Leite em pó',
    category: 'acompanhamentos',
    description: 'Camada generosa de leite em pó fininho.',
    price: 2.0,
    artwork: 'top-leite-po',
  },
  {
    id: 'top-leite-cond',
    name: 'Leite condensado',
    category: 'acompanhamentos',
    description: 'Calda cremosa e brilhante de leite condensado.',
    price: 2.0,
    artwork: 'top-leite-cond',
  },
  {
    id: 'top-pacoca',
    name: 'Paçoca',
    category: 'acompanhamentos',
    description: 'Paçoca tradicional triturada em pedaços.',
    price: 2.0,
    artwork: 'top-pacoca',
  },
  {
    id: 'top-gotas',
    name: 'Gotas de chocolate',
    category: 'acompanhamentos',
    description: 'Gotas de chocolate ao leite crocantes.',
    price: 3.0,
    artwork: 'top-gotas',
  },
  {
    id: 'top-confete',
    name: 'Confete',
    category: 'acompanhamentos',
    description: 'Confeitos coloridos de chocolate ao leite.',
    price: 2.0,
    artwork: 'top-confete',
  },
  {
    id: 'top-pasta-amendoim',
    name: 'Pasta de amendoim',
    category: 'acompanhamentos',
    description: 'Pasta integral de amendoim torrado.',
    price: 3.0,
    artwork: 'top-pasta-amendoim',
  },
  {
    id: 'top-mel',
    name: 'Mel',
    category: 'acompanhamentos',
    description: 'Mel puro em fio para adoçar naturalmente.',
    price: 2.0,
    artwork: 'top-mel',
  },
];

/** Bebidas */
export const DRINKS: ProductItem[] = [
  {
    id: 'drink-agua',
    name: 'Água Mineral',
    category: 'bebidas',
    description: 'Garrafa 500 ml sem gás, bem gelada.',
    price: 4.0,
    image: '/src/assets/images/agua_mineral_1798514106411.jpg',
    artwork: 'photo',
  },
  {
    id: 'drink-agua-gas',
    name: 'Água com gás',
    category: 'bebidas',
    description: 'Garrafa 500 ml refrescante com gás.',
    price: 5.0,
    image: '/src/assets/images/agua_com_gas_1798514106773.jpg',
    artwork: 'photo',
  },
  {
    id: 'drink-laranja',
    name: 'Suco de Laranja',
    category: 'bebidas',
    description: 'Copo 300 ml natural, espremido na hora.',
    price: 8.0,
    image: '/src/assets/images/suco_laranja_1798514107769.jpg',
    artwork: 'photo',
  },
  {
    id: 'drink-refri',
    name: 'Refrigerante lata',
    category: 'bebidas',
    description: 'Lata 350 ml gelada (consulte sabores).',
    price: 6.0,
    image: '/src/assets/images/refrigerante_lata_1798514107338.jpg',
    artwork: 'photo',
  },
];

export const CATEGORY_LABELS: Record<Exclude<MenuCategory, 'todos'>, string> = {
  monte: 'Monte seu açaí',
  especiais: 'Combinação especial',
  cremes: 'Creme extra',
  acompanhamentos: 'Acompanhamento extra',
  bebidas: 'Bebida',
};

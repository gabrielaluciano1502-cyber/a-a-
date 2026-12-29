export type MenuCategory =
  | 'todos'
  | 'monte'
  | 'especiais'
  | 'cremes'
  | 'acompanhamentos'
  | 'bebidas';

export type ArtworkKind =
  | 'photo'
  | 'cup-300'
  | 'cup-500'
  | 'cup-700'
  | 'creme-ninho'
  | 'creme-morango'
  | 'creme-chocolate'
  | 'creme-avela'
  | 'creme-amendoim'
  | 'top-morango'
  | 'top-banana'
  | 'top-granola'
  | 'top-leite-po'
  | 'top-leite-cond'
  | 'top-pacoca'
  | 'top-gotas'
  | 'top-confete'
  | 'top-pasta-amendoim'
  | 'top-mel'
  | 'drink-agua'
  | 'drink-agua-gas'
  | 'drink-laranja'
  | 'drink-refri';

export interface AcaiSizeOption {
  id: string;
  label: string;
  ml: number;
  basePrice: number;
  freeToppingsLimit: number;
  description: string;
  artwork: ArtworkKind;
  highlight?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'todos' | 'monte'>;
  description: string;
  price: number;
  image?: string;
  artwork: ArtworkKind;
  highlight?: string;
  /** Used when sold as an add-on inside "Monte seu açaí" */
  shortLabel?: string;
}

export interface SelectedTopping {
  id: string;
  name: string;
  price: number;
  isFree: boolean;
}

export interface SelectedCreme {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartId: string;
  type: 'custom' | 'product';
  productId: string;
  name: string;
  categoryLabel: string;
  image?: string;
  artwork: ArtworkKind;
  sizeId?: string;
  sizeLabel?: string;
  baseUnitPrice: number;
  /** Final unit price including paid extra toppings and cremes */
  unitPrice: number;
  quantity: number;
  freeToppingsLimit?: number;
  toppings?: SelectedTopping[];
  cremes?: SelectedCreme[];
  notes?: string;
}

export type FulfillmentMode = 'entrega' | 'retirada';
export type PaymentMethod = 'pix' | 'dinheiro' | 'cartao';

export interface CheckoutFormData {
  customerName: string;
  mode: FulfillmentMode;
  address: string;
  neighborhood: string;
  reference: string;
  payment: PaymentMethod;
  changeFor: string;
  notes: string;
}

import { ShoppingBag } from 'lucide-react';
import { STORE_CONFIG } from '../data/menu';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateSection: () => void;
}

const NAV_LINKS = [
  { href: '#monte-seu-acai', label: 'Monte seu açaí' },
  { href: '#especiais', label: 'Combinações' },
  { href: '#extras', label: 'Cremes & Extras' },
  { href: '#bebidas', label: 'Bebidas' },
  { href: '#informacoes', label: 'Loja' },
];

export function Header({
  cartCount,
  onOpenCart,
  onNavigateSection,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-lilac-border bg-cream-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Logotipo tipográfico único */}
        <a
          href="#topo"
          className="font-display text-2xl font-bold tracking-tight text-acai-deep whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
        >
          {STORE_CONFIG.brandName}
        </a>

        {/* Zona 2: Navegação por categorias (desktop) */}
        <nav
          aria-label="Navegação do cardápio"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-acai-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onNavigateSection}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-acai-deep border-b-2 border-transparent hover:border-acai-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação única de carrinho */}
        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-acai-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-acai-hover active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={`Ver pedido com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Ver pedido</span>
          <span
            className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 text-xs font-bold tabular-nums"
            data-testid="header-cart-count"
          >
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}

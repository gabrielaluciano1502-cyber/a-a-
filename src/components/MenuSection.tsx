import { Plus, SlidersHorizontal } from 'lucide-react';
import {
  ACAI_SIZES,
  CREMES,
  DRINKS,
  MENU_CATEGORIES,
  SPECIAL_COMBOS,
  TOPPINGS,
} from '../data/menu';
import type { AcaiSizeOption, MenuCategory, ProductItem } from '../types/order';
import { formatPrice } from '../utils/currency';
import { ItemArtwork } from './ItemArtwork';

interface MenuSectionProps {
  activeCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  onCustomizeSize: (size: AcaiSizeOption) => void;
  onAddProduct: (product: ProductItem) => void;
}

export function MenuSection({
  activeCategory,
  onSelectCategory,
  onCustomizeSize,
  onAddProduct,
}: MenuSectionProps) {
  const showMonte = activeCategory === 'todos' || activeCategory === 'monte';
  const showEspeciais =
    activeCategory === 'todos' || activeCategory === 'especiais';
  const showCremes = activeCategory === 'todos' || activeCategory === 'cremes';
  const showAcompanhamentos =
    activeCategory === 'todos' || activeCategory === 'acompanhamentos';
  const showBebidas =
    activeCategory === 'todos' || activeCategory === 'bebidas';

  return (
    <section
      id="cardapio"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      {/* Cabeçalho da seção e barra de filtros */}
      <div className="flex flex-col gap-6 border-b border-lilac-border pb-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-acai-deep sm:text-4xl">
              Cardápio digital
            </h2>
            <p className="mt-1.5 text-sm text-acai-muted sm:text-base">
              Escolha um tamanho para montar do seu jeito ou adicione nossas
              combinações prontas.
            </p>
          </div>
          <p className="text-xs font-medium text-acai-muted">
            Toque em qualquer item para personalizar ou adicionar
          </p>
        </div>

        {/* Filtros por categoria — rolagem horizontal confortável no celular */}
        <div
          role="tablist"
          aria-label="Filtrar categorias do cardápio"
          className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.id)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-acai-primary text-white'
                    : 'bg-lilac-tint text-acai-deep hover:bg-[#E7DCF2]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 space-y-16">
        {/* 1. Monte seu açaí */}
        {showMonte && (
          <div id="monte-seu-acai" className="scroll-mt-24">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-2xl font-bold text-acai-deep">
                Monte seu açaí
              </h3>
              <p className="text-sm text-acai-muted">
                Açaí tradicional · Acompanhamentos grátis conforme o tamanho
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {ACAI_SIZES.map((size) => (
                <article
                  key={size.id}
                  onClick={() => onCustomizeSize(size)}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-lilac-border bg-cream-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-lilac-accent hover:shadow-md hover:shadow-acai-deep/5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <ItemArtwork kind={size.artwork} alt={size.label} />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-xl font-bold text-acai-deep">
                        {size.label}
                      </h4>
                      <span className="text-base font-bold text-acai-primary tabular-nums whitespace-nowrap">
                        {formatPrice(size.basePrice)}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-acai-muted">
                      {size.description}
                    </p>

                    <div className="mt-3 text-xs font-medium text-berry-rose">
                      {size.highlight
                        ? `${size.highlight} · Até ${size.freeToppingsLimit} grátis`
                        : `Até ${size.freeToppingsLimit} acompanhamentos grátis`}
                    </div>

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCustomizeSize(size);
                        }}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-acai-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-acai-hover active:scale-[0.98] cursor-pointer"
                      >
                        <SlidersHorizontal
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        Personalizar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* 2. Combinações especiais */}
        {showEspeciais && (
          <div id="especiais" className="scroll-mt-24">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-2xl font-bold text-acai-deep">
                Combinações especiais
              </h3>
              <p className="text-sm text-acai-muted">
                Receitas prontas da casa · Prontas para adicionar ao pedido
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SPECIAL_COMBOS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={onAddProduct}
                />
              ))}
            </div>
          </div>
        )}

        {/* 3. Cremes */}
        {showCremes && (
          <div id="extras" className="scroll-mt-24">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-2xl font-bold text-acai-deep">
                Cremes
              </h3>
              <p className="text-sm text-acai-muted">
                Porção extra à parte para deixar seu açaí ainda mais cremoso
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CREMES.map((product) => (
                <CompactProductCard
                  key={product.id}
                  product={product}
                  onAdd={onAddProduct}
                />
              ))}
            </div>
          </div>
        )}

        {/* 4. Acompanhamentos */}
        {showAcompanhamentos && (
          <div id="acompanhamentos" className="scroll-mt-24">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-2xl font-bold text-acai-deep">
                Acompanhamentos
              </h3>
              <p className="text-sm text-acai-muted">
                Porções avulsas para complementar seu pedido
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TOPPINGS.map((product) => (
                <CompactProductCard
                  key={product.id}
                  product={product}
                  onAdd={onAddProduct}
                />
              ))}
            </div>
          </div>
        )}

        {/* 5. Bebidas */}
        {showBebidas && (
          <div id="bebidas" className="scroll-mt-24">
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-2xl font-bold text-acai-deep">
                Bebidas
              </h3>
              <p className="text-sm text-acai-muted">
                Geladas para acompanhar seu açaí
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DRINKS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={onAddProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onAdd,
}: {
  product: ProductItem;
  onAdd: (product: ProductItem) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-lilac-border bg-cream-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-lilac-accent hover:shadow-md hover:shadow-acai-deep/5">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <ItemArtwork
          kind={product.artwork}
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        {product.highlight && (
          <p className="mb-1 text-xs font-medium text-berry-rose">
            {product.highlight}
          </p>
        )}

        <h4 className="font-display text-lg font-bold leading-snug text-acai-deep">
          {product.name}
        </h4>

        <p className="mt-1.5 text-sm leading-relaxed text-acai-muted">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-base font-bold text-acai-deep tabular-nums">
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-lilac-tint px-4 py-2 text-sm font-semibold text-acai-primary transition-colors hover:bg-acai-primary hover:text-white active:scale-[0.97] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}

function CompactProductCard({
  product,
  onAdd,
}: {
  product: ProductItem;
  onAdd: (product: ProductItem) => void;
}) {
  return (
    <article className="group flex items-center gap-4 rounded-2xl border border-lilac-border bg-cream-surface p-3.5 transition-all duration-200 hover:border-lilac-accent hover:shadow-sm">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
        <ItemArtwork
          kind={product.artwork}
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h4 className="truncate font-display text-base font-bold text-acai-deep">
          {product.name}
        </h4>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-acai-muted">
          {product.description}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-acai-deep tabular-nums">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-lilac-tint px-3 py-1 text-xs font-semibold text-acai-primary transition-colors hover:bg-acai-primary hover:text-white cursor-pointer"
            aria-label={`Adicionar ${product.name}`}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}

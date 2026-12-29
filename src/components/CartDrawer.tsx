import { useEffect } from 'react';
import { Minus, Pencil, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/menu';
import type { CartItem } from '../types/order';
import { calculateCartTotal, formatPrice } from '../utils/currency';
import { ItemArtwork } from './ItemArtwork';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onEditCustomItem: (item: CartItem) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onEditCustomItem,
  onClearCart,
  onCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = calculateCartTotal(items);
  const deliveryFee = STORE_CONFIG.deliveryFee;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar carrinho"
        className="animate-fade fixed inset-0 bg-acai-deep/45 backdrop-blur-[2px] cursor-default"
      />

      <aside className="animate-drawer relative z-10 flex h-full w-full max-w-md flex-col bg-cream-canvas shadow-2xl">
        {/* Topo */}
        <div className="flex items-center justify-between border-b border-lilac-border bg-cream-surface px-5 py-4">
          <div className="flex items-center gap-2.5">
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold text-acai-deep"
            >
              Seu pedido
            </h2>
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-medium text-acai-muted underline-offset-2 hover:text-berry-rose hover:underline cursor-pointer"
              >
                Limpar
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lilac-tint text-acai-deep transition-colors hover:bg-[#E7DCF2] cursor-pointer"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Lista */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-lilac-tint text-acai-soft">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-acai-deep">
                Seu pedido está vazio
              </h3>
              <p className="mt-1.5 max-w-[260px] text-sm text-acai-muted">
                Escolha um tamanho em Monte seu açaí ou adicione uma combinação
                especial do cardápio.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-acai-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-acai-hover cursor-pointer"
              >
                Explorar cardápio
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const freeTops = (item.toppings ?? []).filter((t) => t.isFree);
                const paidTops = (item.toppings ?? []).filter((t) => !t.isFree);

                return (
                  <li
                    key={item.cartId}
                    className="rounded-2xl border border-lilac-border bg-cream-surface p-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <ItemArtwork
                          kind={item.artwork}
                          src={item.image}
                          alt={item.name}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-base font-bold leading-snug text-acai-deep">
                              {item.name}
                            </h3>
                            <p className="text-xs text-acai-muted">
                              {item.categoryLabel}
                              {item.sizeLabel && item.type === 'custom'
                                ? ` · ${item.sizeLabel}`
                                : ''}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm font-bold text-acai-deep tabular-nums">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>

                        {item.type === 'custom' && (
                          <div className="mt-2.5 space-y-1 text-xs leading-relaxed text-acai-muted">
                            {freeTops.length > 0 && (
                              <p>
                                <span className="font-semibold text-acai-deep">
                                  Grátis:
                                </span>{' '}
                                {freeTops.map((t) => t.name).join(', ')}
                              </p>
                            )}
                            {paidTops.length > 0 && (
                              <p>
                                <span className="font-semibold text-berry-rose">
                                  Extras:
                                </span>{' '}
                                {paidTops
                                  .map(
                                    (t) => `${t.name} (+${formatPrice(t.price)})`
                                  )
                                  .join(', ')}
                              </p>
                            )}
                            {item.cremes && item.cremes.length > 0 && (
                              <p>
                                <span className="font-semibold text-acai-deep">
                                  Cremes:
                                </span>{' '}
                                {item.cremes
                                  .map(
                                    (c) => `${c.name} (+${formatPrice(c.price)})`
                                  )
                                  .join(', ')}
                              </p>
                            )}
                            {item.notes && (
                              <p className="italic text-acai-muted">
                                Obs.: {item.notes}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Ações do item */}
                    <div className="mt-3.5 flex items-center justify-between border-t border-lilac-border pt-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartId)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-acai-muted transition-colors hover:bg-berry-soft hover:text-berry-rose cursor-pointer"
                          aria-label={`Remover ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                        {item.type === 'custom' && (
                          <button
                            type="button"
                            onClick={() => onEditCustomItem(item)}
                            className="inline-flex min-h-[32px] items-center gap-1 rounded-full px-2.5 text-xs font-medium text-acai-primary transition-colors hover:bg-lilac-tint cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            Editar
                          </button>
                        )}
                      </div>

                      <div className="inline-flex items-center rounded-full border border-lilac-border bg-cream-canvas">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartId, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-acai-deep transition-colors hover:bg-lilac-tint cursor-pointer"
                          aria-label={`Diminuir quantidade de ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[26px] text-center text-xs font-bold text-acai-deep tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartId, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-acai-deep transition-colors hover:bg-lilac-tint cursor-pointer"
                          aria-label={`Aumentar quantidade de ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Rodapé */}
        {items.length > 0 && (
          <div className="border-t border-lilac-border bg-cream-surface px-5 py-4">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between text-acai-muted">
                <dt>Subtotal</dt>
                <dd className="font-medium text-acai-deep tabular-nums">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              {deliveryFee > 0 && (
                <div className="flex justify-between text-acai-muted">
                  <dt>Taxa de entrega (se aplicável)</dt>
                  <dd className="font-medium text-acai-deep tabular-nums">
                    {formatPrice(deliveryFee)}
                  </dd>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-lilac-border pt-2.5">
                <dt className="font-display text-base font-bold text-acai-deep">
                  Total estimado
                </dt>
                <dd className="font-display text-xl font-bold text-acai-primary tabular-nums">
                  {formatPrice(subtotal)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full bg-acai-primary px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-acai-hover active:scale-[0.99] cursor-pointer"
            >
              Finalizar pedido
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

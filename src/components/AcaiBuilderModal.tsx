import { useEffect, useMemo, useState } from 'react';
import { Check, Info, Minus, Plus, X } from 'lucide-react';
import { ACAI_SIZES, CREMES, TOPPINGS } from '../data/menu';
import type { AcaiSizeOption, CartItem } from '../types/order';
import { calculateCustomAcaiTotals, formatPrice } from '../utils/currency';

interface AcaiBuilderModalProps {
  isOpen: boolean;
  initialSize: AcaiSizeOption;
  editingItem?: CartItem | null;
  onClose: () => void;
  onConfirm: (item: CartItem, isEditing: boolean) => void;
}

export function AcaiBuilderModal({
  isOpen,
  initialSize,
  editingItem,
  onClose,
  onConfirm,
}: AcaiBuilderModalProps) {
  const [selectedSizeId, setSelectedSizeId] = useState(initialSize.id);
  const [selectedToppingIds, setSelectedToppingIds] = useState<string[]>([]);
  const [selectedCremeIds, setSelectedCremeIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!isOpen) return;
    if (editingItem) {
      setSelectedSizeId(editingItem.sizeId ?? initialSize.id);
      setSelectedToppingIds((editingItem.toppings ?? []).map((t) => t.id));
      setSelectedCremeIds((editingItem.cremes ?? []).map((c) => c.id));
      setNotes(editingItem.notes ?? '');
      setQuantity(editingItem.quantity);
    } else {
      setSelectedSizeId(initialSize.id);
      setSelectedToppingIds([]);
      setSelectedCremeIds([]);
      setNotes('');
      setQuantity(1);
    }
  }, [isOpen, initialSize, editingItem]);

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

  const activeSize = useMemo(
    () => ACAI_SIZES.find((s) => s.id === selectedSizeId) ?? ACAI_SIZES[1],
    [selectedSizeId]
  );

  const totals = useMemo(
    () =>
      calculateCustomAcaiTotals(
        activeSize,
        selectedToppingIds,
        selectedCremeIds,
        TOPPINGS,
        CREMES,
        quantity
      ),
    [activeSize, selectedToppingIds, selectedCremeIds, quantity]
  );

  if (!isOpen) return null;

  const freeLimit = activeSize.freeToppingsLimit;
  const freeCount = totals.resolvedToppings.freeCount;
  const paidCount = totals.resolvedToppings.paidCount;
  const limitReached = selectedToppingIds.length >= freeLimit;
  const progressPct = Math.min((freeCount / freeLimit) * 100, 100);

  const toggleTopping = (id: string) => {
    setSelectedToppingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCreme = (id: string) => {
    setSelectedCremeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    const cartItem: CartItem = {
      cartId: editingItem
        ? editingItem.cartId
        : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'custom',
      productId: activeSize.id,
      name: `${activeSize.label} personalizado`,
      categoryLabel: 'Monte seu açaí',
      artwork: activeSize.artwork,
      sizeId: activeSize.id,
      sizeLabel: activeSize.label,
      baseUnitPrice: activeSize.basePrice,
      unitPrice: totals.unitPrice,
      quantity,
      freeToppingsLimit: activeSize.freeToppingsLimit,
      toppings: totals.resolvedToppings.items,
      cremes: totals.resolvedCremes.items,
      notes: notes.trim(),
    };
    onConfirm(cartItem, Boolean(editingItem));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="builder-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar personalização"
        className="animate-fade fixed inset-0 bg-acai-deep/50 backdrop-blur-[2px] cursor-default"
      />

      {/* Modal / Bottom Sheet */}
      <div className="animate-sheet sm:animate-modal relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-cream-canvas shadow-2xl sm:max-h-[90vh] sm:max-w-2xl sm:rounded-3xl">
        {/* Grab handle mobile */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1.5 w-10 rounded-full bg-lilac-accent" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-lilac-border bg-cream-surface px-5 py-4 sm:px-6">
          <div>
            <h2
              id="builder-title"
              className="font-display text-2xl font-bold text-acai-deep"
            >
              {editingItem ? 'Editar seu açaí' : 'Monte seu açaí'}
            </h2>
            <p className="mt-0.5 text-sm text-acai-muted">
              Base de açaí tradicional · {activeSize.label} por{' '}
              <span className="font-semibold text-acai-deep tabular-nums">
                {formatPrice(activeSize.basePrice)}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lilac-tint text-acai-deep transition-colors hover:bg-[#E7DCF2] cursor-pointer"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Conteúdo rolável */}
        <div className="flex-1 space-y-8 overflow-y-auto px-5 py-6 sm:px-6">
          {/* Passo 1: Tamanho */}
          <section aria-labelledby="step-size">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h3
                id="step-size"
                className="font-display text-lg font-bold text-acai-deep"
              >
                1. Escolha o tamanho
              </h3>
              <span className="text-xs font-medium text-acai-muted">
                Obrigatório
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {ACAI_SIZES.map((size) => {
                const selected = size.id === activeSize.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setSelectedSizeId(size.id)}
                    className={`flex flex-row items-center justify-between rounded-2xl border p-4 text-left transition-all sm:flex-col sm:items-start sm:justify-start cursor-pointer ${
                      selected
                        ? 'border-acai-primary bg-lilac-tint ring-1 ring-acai-primary'
                        : 'border-lilac-border bg-cream-surface hover:border-lilac-accent'
                    }`}
                  >
                    <div>
                      <span className="block font-display text-base font-bold text-acai-deep">
                        {size.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-acai-muted">
                        Até {size.freeToppingsLimit} grátis
                      </span>
                    </div>
                    <span className="text-sm font-bold text-acai-primary tabular-nums sm:mt-2">
                      {formatPrice(size.basePrice)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Passo 2: Acompanhamentos */}
          <section aria-labelledby="step-toppings">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <h3
                id="step-toppings"
                className="font-display text-lg font-bold text-acai-deep"
              >
                2. Acompanhamentos
              </h3>
              <span className="text-xs font-semibold text-acai-primary tabular-nums">
                {freeCount} de {freeLimit} grátis selecionados
                {paidCount > 0 ? ` · +${paidCount} extra${paidCount > 1 ? 's' : ''}` : ''}
              </span>
            </div>

            {/* Barra de progresso da cota gratuita */}
            <div className="mb-3 h-2 w-full overflow-hidden rounded-full bg-lilac-border">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  limitReached ? 'bg-berry-rose' : 'bg-acai-primary'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {limitReached ? (
              <div
                role="status"
                className="mb-4 flex items-start gap-2.5 rounded-2xl bg-berry-soft px-4 py-3 text-xs leading-relaxed text-[#7E2448]"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>
                  <strong className="font-semibold">
                    Limite gratuito atingido ({freeLimit} de {freeLimit}).
                  </strong>{' '}
                  Você ainda pode adicionar mais acompanhamentos: cada item extra
                  será cobrado conforme o valor indicado ao lado. Para trocar,
                  toque em um item selecionado.
                </p>
              </div>
            ) : (
              <p className="mb-4 text-xs text-acai-muted">
                Escolha até {freeLimit} acompanhamentos sem custo adicional.
                Você pode remover ou substituir quando quiser.
              </p>
            )}

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {TOPPINGS.map((topping) => {
                const selectionIndex = selectedToppingIds.indexOf(topping.id);
                const isSelected = selectionIndex !== -1;
                const isFreeSlot = isSelected && selectionIndex < freeLimit;
                const nextIsPaid = !isSelected && limitReached;

                return (
                  <button
                    key={topping.id}
                    type="button"
                    onClick={() => toggleTopping(topping.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[52px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? isFreeSlot
                          ? 'border-acai-primary bg-lilac-tint'
                          : 'border-berry-rose bg-berry-soft'
                        : 'border-lilac-border bg-cream-surface hover:border-lilac-accent'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isSelected
                            ? isFreeSlot
                              ? 'border-acai-primary bg-acai-primary text-white'
                              : 'border-berry-rose bg-berry-rose text-white'
                            : 'border-lilac-accent bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="truncate text-sm font-medium text-acai-deep">
                        {topping.name}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-semibold tabular-nums whitespace-nowrap ${
                        isSelected
                          ? isFreeSlot
                            ? 'text-acai-primary'
                            : 'text-berry-rose'
                          : nextIsPaid
                            ? 'text-acai-muted'
                            : 'text-acai-soft'
                      }`}
                    >
                      {isSelected
                        ? isFreeSlot
                          ? 'Grátis'
                          : `+ ${formatPrice(topping.price)}`
                        : nextIsPaid
                          ? `+ ${formatPrice(topping.price)}`
                          : 'Grátis na cota'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Passo 3: Cremes */}
          <section aria-labelledby="step-cremes">
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
              <h3
                id="step-cremes"
                className="font-display text-lg font-bold text-acai-deep"
              >
                3. Cremes adicionais
              </h3>
              <span className="text-xs font-medium text-acai-muted">
                Cobrados à parte
              </span>
            </div>
            <p className="mb-4 text-xs text-acai-muted">
              Deixe seu açaí ainda mais cremoso escolhendo um ou mais sabores.
            </p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CREMES.map((creme) => {
                const isSelected = selectedCremeIds.includes(creme.id);
                return (
                  <button
                    key={creme.id}
                    type="button"
                    onClick={() => toggleCreme(creme.id)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[52px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-acai-primary bg-lilac-tint'
                        : 'border-lilac-border bg-cream-surface hover:border-lilac-accent'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isSelected
                            ? 'border-acai-primary bg-acai-primary text-white'
                            : 'border-lilac-accent bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="truncate text-sm font-medium text-acai-deep">
                        {creme.name}
                      </span>
                    </div>

                    <span className="shrink-0 text-xs font-semibold text-acai-primary tabular-nums whitespace-nowrap">
                      + {formatPrice(creme.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Passo 4: Observações */}
          <section aria-labelledby="step-notes">
            <label
              htmlFor="acai-notes"
              className="mb-2 block font-display text-lg font-bold text-acai-deep"
            >
              4. Observações
            </label>
            <textarea
              id="acai-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              maxLength={240}
              placeholder="Ex.: pouco leite condensado, colocar granola separada, sem colher..."
              className="w-full resize-none rounded-2xl border border-lilac-border bg-cream-surface px-4 py-3 text-sm text-acai-deep placeholder:text-acai-muted/65 focus:border-acai-primary focus:outline-none"
            />
          </section>

          {/* Resumo das escolhas */}
          <section
            aria-label="Resumo da personalização"
            className="rounded-2xl border border-lilac-border bg-cream-surface p-4"
          >
            <h4 className="text-sm font-bold text-acai-deep">
              Resumo da sua escolha
            </h4>
            <dl className="mt-2.5 space-y-1.5 text-xs text-acai-muted">
              <div className="flex justify-between gap-4">
                <dt>Base</dt>
                <dd className="text-right font-medium text-acai-deep tabular-nums">
                  {activeSize.label} ({formatPrice(activeSize.basePrice)})
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Acompanhamentos grátis</dt>
                <dd className="text-right font-medium text-acai-deep">
                  {totals.resolvedToppings.items.filter((t) => t.isFree).length > 0
                    ? totals.resolvedToppings.items
                        .filter((t) => t.isFree)
                        .map((t) => t.name)
                        .join(', ')
                    : 'Nenhum selecionado'}
                </dd>
              </div>
              {totals.resolvedToppings.paidCount > 0 && (
                <div className="flex justify-between gap-4">
                  <dt>Acompanhamentos extras</dt>
                  <dd className="text-right font-medium text-berry-rose tabular-nums">
                    {totals.resolvedToppings.items
                      .filter((t) => !t.isFree)
                      .map((t) => t.name)
                      .join(', ')}{' '}
                    (+{formatPrice(totals.resolvedToppings.extrasTotal)})
                  </dd>
                </div>
              )}
              {totals.resolvedCremes.items.length > 0 && (
                <div className="flex justify-between gap-4">
                  <dt>Cremes</dt>
                  <dd className="text-right font-medium text-acai-deep tabular-nums">
                    {totals.resolvedCremes.items.map((c) => c.name).join(', ')} (+
                    {formatPrice(totals.resolvedCremes.cremesTotal)})
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        {/* Rodapé fixo com quantidade e total */}
        <div className="border-t border-lilac-border bg-cream-surface px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Quantidade */}
            <div className="inline-flex h-12 shrink-0 items-center rounded-full border border-lilac-border bg-cream-canvas px-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                className="flex h-10 w-10 items-center justify-center rounded-full text-acai-deep transition-colors hover:bg-lilac-tint disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                aria-label="Diminuir quantidade"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                className="min-w-[28px] text-center text-sm font-bold text-acai-deep tabular-nums"
                aria-live="polite"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="flex h-10 w-10 items-center justify-center rounded-full text-acai-deep transition-colors hover:bg-lilac-tint cursor-pointer"
                aria-label="Aumentar quantidade"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Confirmar */}
            <button
              type="button"
              onClick={handleConfirm}
              className="flex h-12 flex-1 items-center justify-between gap-2 rounded-full bg-acai-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-acai-hover active:scale-[0.99] sm:text-base cursor-pointer"
            >
              <span className="truncate">
                {editingItem ? 'Salvar alterações' : 'Adicionar ao pedido'}
              </span>
              <span className="shrink-0 font-bold tabular-nums">
                {formatPrice(totals.totalPrice)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

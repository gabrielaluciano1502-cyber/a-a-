import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../data/menu';
import type {
  CartItem,
  CheckoutFormData,
  PaymentMethod,
} from '../types/order';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotal,
  formatPrice,
} from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onBackToCart: () => void;
}

const INITIAL_FORM: CheckoutFormData = {
  customerName: '',
  mode: 'entrega',
  address: '',
  neighborhood: '',
  reference: '',
  payment: 'pix',
  changeFor: '',
  notes: '',
};

export function CheckoutModal({
  isOpen,
  items,
  onClose,
  onBackToCart,
}: CheckoutModalProps) {
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [step, setStep] = useState<'form' | 'preview'>('form');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setStep('form');
    setErrors({});
    setCopied(false);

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

  const subtotal = useMemo(() => calculateCartTotal(items), [items]);
  const deliveryFee = form.mode === 'entrega' ? STORE_CONFIG.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  const message = useMemo(
    () => buildWhatsAppMessage(items, form),
    [items, form]
  );
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);

  if (!isOpen) return null;

  const validate = () => {
    const next: Partial<Record<string, string>> = {};
    if (!form.customerName.trim()) {
      next.customerName = 'Informe seu nome para identificar o pedido.';
    }
    if (form.mode === 'entrega' && !form.address.trim()) {
      next.address = 'Informe o endereço de entrega (rua e número).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStep('preview');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar finalização"
        className="animate-fade fixed inset-0 bg-acai-deep/50 backdrop-blur-[2px] cursor-default"
      />

      <div className="animate-sheet sm:animate-modal relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-cream-canvas shadow-2xl sm:max-h-[90vh] sm:max-w-lg sm:rounded-3xl">
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1.5 w-10 rounded-full bg-lilac-accent" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-lilac-border bg-cream-surface px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => (step === 'preview' ? setStep('form') : onBackToCart())}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-acai-deep transition-colors hover:bg-lilac-tint cursor-pointer"
              aria-label="Voltar"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div>
              <h2
                id="checkout-title"
                className="font-display text-xl font-bold text-acai-deep"
              >
                {step === 'form' ? 'Finalizar pedido' : 'Revisar mensagem'}
              </h2>
              <p className="text-xs text-acai-muted">
                {step === 'form'
                  ? 'Preencha seus dados para gerar o pedido'
                  : 'Confira antes de enviar pelo WhatsApp'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-lilac-tint text-acai-deep transition-colors hover:bg-[#E7DCF2] cursor-pointer"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Nome */}
              <div>
                <label
                  htmlFor="customer-name"
                  className="mb-1.5 block text-sm font-semibold text-acai-deep"
                >
                  Seu nome
                </label>
                <input
                  id="customer-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, customerName: e.target.value }));
                    if (errors.customerName) {
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }
                  }}
                  placeholder="Ex.: Mariana Silva"
                  className={`min-h-[46px] w-full rounded-xl border bg-cream-surface px-4 text-sm text-acai-deep placeholder:text-acai-muted/65 focus:border-acai-primary focus:outline-none ${
                    errors.customerName ? 'border-berry-rose' : 'border-lilac-border'
                  }`}
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs font-medium text-berry-rose">
                    {errors.customerName}
                  </p>
                )}
              </div>

              {/* Modalidade */}
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-acai-deep">
                  Como prefere receber?
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, mode: 'entrega' }))}
                    className={`min-h-[46px] rounded-xl border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                      form.mode === 'entrega'
                        ? 'border-acai-primary bg-lilac-tint text-acai-primary'
                        : 'border-lilac-border bg-cream-surface text-acai-deep hover:border-lilac-accent'
                    }`}
                  >
                    Entrega
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, mode: 'retirada' }))}
                    className={`min-h-[46px] rounded-xl border px-4 text-sm font-semibold transition-colors cursor-pointer ${
                      form.mode === 'retirada'
                        ? 'border-acai-primary bg-lilac-tint text-acai-primary'
                        : 'border-lilac-border bg-cream-surface text-acai-deep hover:border-lilac-accent'
                    }`}
                  >
                    Retirada no local
                  </button>
                </div>
              </div>

              {/* Endereço (somente entrega) */}
              {form.mode === 'entrega' && (
                <div className="space-y-3 rounded-2xl border border-lilac-border bg-cream-surface p-4">
                  <div>
                    <label
                      htmlFor="delivery-address"
                      className="mb-1 block text-xs font-semibold text-acai-deep"
                    >
                      Rua, número e complemento
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, address: e.target.value }));
                        if (errors.address) {
                          setErrors((prev) => ({ ...prev, address: undefined }));
                        }
                      }}
                      placeholder="Ex.: Rua das Flores, 128 — Apto 24"
                      className={`min-h-[42px] w-full rounded-xl border bg-cream-canvas px-3.5 text-sm text-acai-deep placeholder:text-acai-muted/65 focus:border-acai-primary focus:outline-none ${
                        errors.address ? 'border-berry-rose' : 'border-lilac-border'
                      }`}
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs font-medium text-berry-rose">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="delivery-neighborhood"
                        className="mb-1 block text-xs font-semibold text-acai-deep"
                      >
                        Bairro
                      </label>
                      <input
                        id="delivery-neighborhood"
                        type="text"
                        value={form.neighborhood}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            neighborhood: e.target.value,
                          }))
                        }
                        placeholder="Ex.: Centro"
                        className="min-h-[42px] w-full rounded-xl border border-lilac-border bg-cream-canvas px-3.5 text-sm text-acai-deep placeholder:text-acai-muted/65 focus:border-acai-primary focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="delivery-ref"
                        className="mb-1 block text-xs font-semibold text-acai-deep"
                      >
                        Referência (opcional)
                      </label>
                      <input
                        id="delivery-ref"
                        type="text"
                        value={form.reference}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            reference: e.target.value,
                          }))
                        }
                        placeholder="Ex.: Próximo à praça"
                        className="min-h-[42px] w-full rounded-xl border border-lilac-border bg-cream-canvas px-3.5 text-sm text-acai-deep placeholder:text-acai-muted/65 focus:border-acai-primary focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Retirada info */}
              {form.mode === 'retirada' && (
                <div className="rounded-2xl border border-lilac-border bg-lilac-tint/60 p-4 text-xs leading-relaxed text-acai-deep">
                  <p className="font-semibold">Retirada no balcão Açaíê</p>
                  <p className="mt-0.5 text-acai-muted">
                    {STORE_CONFIG.address.street} · Tempo médio:{' '}
                    {STORE_CONFIG.pickupEstimate}
                  </p>
                </div>
              )}

              {/* Forma de pagamento */}
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-acai-deep">
                  Forma de pagamento
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'pix', label: 'Pix' },
                      { id: 'dinheiro', label: 'Dinheiro' },
                      { id: 'cartao', label: 'Cartão' },
                    ] as { id: PaymentMethod; label: string }[]
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, payment: option.id }))
                      }
                      className={`min-h-[44px] rounded-xl border px-3 text-sm font-semibold transition-colors cursor-pointer ${
                        form.payment === option.id
                          ? 'border-acai-primary bg-lilac-tint text-acai-primary'
                          : 'border-lilac-border bg-cream-surface text-acai-deep hover:border-lilac-accent'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {form.payment === 'dinheiro' && (
                  <div className="mt-3">
                    <label
                      htmlFor="change-for"
                      className="mb-1 block text-xs font-semibold text-acai-deep"
                    >
                      Precisa de troco para quanto? (opcional)
                    </label>
                    <input
                      id="change-for"
                      type="text"
                      value={form.changeFor}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, changeFor: e.target.value }))
                      }
                      placeholder="Ex.: R$ 50,00"
                      className="min-h-[42px] w-full rounded-xl border border-lilac-border bg-cream-surface px-3.5 text-sm text-acai-deep placeholder:text-acai-muted/65 focus:border-acai-primary focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Observações */}
              <div>
                <label
                  htmlFor="order-notes"
                  className="mb-1.5 block text-sm font-semibold text-acai-deep"
                >
                  Observações adicionais (opcional)
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  maxLength={240}
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Ex.: interfone não funciona, tocar campainha..."
                  className="w-full resize-none rounded-xl border border-lilac-border bg-cream-surface px-4 py-2.5 text-sm text-acai-deep placeholder:text-acai-muted/65 focus:border-acai-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Rodapé do formulário */}
            <div className="border-t border-lilac-border bg-cream-surface px-5 py-4 sm:px-6">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-sm text-acai-muted">Total do pedido</span>
                <span className="font-display text-xl font-bold text-acai-primary tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>
              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-acai-primary px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-acai-hover active:scale-[0.99] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Gerar pedido no WhatsApp
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
              <p className="text-sm leading-relaxed text-acai-muted">
                Seu pedido ainda{' '}
                <strong className="font-semibold text-acai-deep">
                  não foi enviado
                </strong>
                . Confira a mensagem abaixo e toque no botão para abrir o
                WhatsApp e confirmar o envio.
              </p>

              <div className="rounded-2xl border border-lilac-border bg-cream-surface p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-acai-soft">
                    Prévia da mensagem para WhatsApp
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-full bg-lilac-tint px-3 py-1 text-xs font-semibold text-acai-primary transition-colors hover:bg-[#E7DCF2] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiada
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copiar texto
                      </>
                    )}
                  </button>
                </div>

                <pre className="max-h-64 overflow-y-auto whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-acai-deep">
                  {message}
                </pre>
              </div>

              <p className="text-xs leading-relaxed text-acai-muted">
                Modo demonstrativo: este cardápio utiliza o número fictício{' '}
                <span className="font-semibold text-acai-deep">
                  {STORE_CONFIG.whatsappDisplay}
                </span>
                . Substitua pelo WhatsApp real da açaiteria no arquivo de
                configuração antes de publicar.
              </p>
            </div>

            <div className="space-y-2.5 border-t border-lilac-border bg-cream-surface px-5 py-4 sm:px-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1F7A4D] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#196640] active:scale-[0.99]"
              >
                Abrir WhatsApp com o pedido
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setStep('form')}
                className="flex min-h-[40px] w-full items-center justify-center rounded-full text-sm font-medium text-acai-muted transition-colors hover:bg-lilac-tint hover:text-acai-deep cursor-pointer"
              >
                Alterar dados do pedido
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

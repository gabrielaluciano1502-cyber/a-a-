import { STORE_CONFIG } from '../data/menu';
import type {
  AcaiSizeOption,
  CartItem,
  CheckoutFormData,
  ProductItem,
  SelectedCreme,
  SelectedTopping,
} from '../types/order';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatPrice(value: number): string {
  return brlFormatter.format(value);
}

/**
 * Classifica acompanhamentos respeitando a ordem de seleção:
 * os primeiros N itens (limite do tamanho) são gratuitos e os demais pagos.
 */
export function resolveToppings(
  toppingIds: string[],
  catalog: ProductItem[],
  freeLimit: number
): {
  items: SelectedTopping[];
  freeCount: number;
  paidCount: number;
  extrasTotal: number;
} {
  const items: SelectedTopping[] = [];
  let extrasTotal = 0;
  let paidCount = 0;

  toppingIds.forEach((id, index) => {
    const found = catalog.find((item) => item.id === id);
    if (!found) return;
    const isFree = index < freeLimit;
    if (!isFree) {
      extrasTotal += found.price;
      paidCount += 1;
    }
    items.push({
      id: found.id,
      name: found.name,
      price: found.price,
      isFree,
    });
  });

  const freeCount = Math.min(items.length, freeLimit);
  return { items, freeCount, paidCount, extrasTotal };
}

export function resolveCremes(
  cremeIds: string[],
  catalog: ProductItem[]
): { items: SelectedCreme[]; cremesTotal: number } {
  const items: SelectedCreme[] = [];
  let cremesTotal = 0;

  cremeIds.forEach((id) => {
    const found = catalog.find((item) => item.id === id);
    if (!found) return;
    cremesTotal += found.price;
    items.push({
      id: found.id,
      name: found.name,
      price: found.price,
    });
  });

  return { items, cremesTotal };
}

export function calculateCustomAcaiTotals(
  size: AcaiSizeOption,
  toppingIds: string[],
  cremeIds: string[],
  toppingCatalog: ProductItem[],
  cremeCatalog: ProductItem[],
  quantity: number
) {
  const resolvedToppings = resolveToppings(
    toppingIds,
    toppingCatalog,
    size.freeToppingsLimit
  );
  const resolvedCremes = resolveCremes(cremeIds, cremeCatalog);
  const unitPrice =
    size.basePrice + resolvedToppings.extrasTotal + resolvedCremes.cremesTotal;
  const totalPrice = unitPrice * quantity;

  return {
    resolvedToppings,
    resolvedCremes,
    unitPrice,
    totalPrice,
  };
}

export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function calculateCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

const PAYMENT_LABELS: Record<CheckoutFormData['payment'], string> = {
  pix: 'Pix',
  dinheiro: 'Dinheiro',
  cartao: 'Cartão (na entrega/retirada)',
};

export function buildWhatsAppMessage(
  items: CartItem[],
  form: CheckoutFormData
): string {
  const subtotal = calculateCartTotal(items);
  const deliveryFee = form.mode === 'entrega' ? STORE_CONFIG.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  const lines: string[] = [];
  lines.push(`*Novo pedido — ${STORE_CONFIG.brandName}*`);
  lines.push('');
  lines.push(`*Cliente:* ${form.customerName.trim()}`);
  lines.push(
    `*Atendimento:* ${form.mode === 'entrega' ? 'Entrega' : 'Retirada no local'}`
  );

  if (form.mode === 'entrega') {
    const addressParts = [form.address.trim()];
    if (form.neighborhood.trim()) addressParts.push(form.neighborhood.trim());
    lines.push(`*Endereço:* ${addressParts.join(' — ')}`);
    if (form.reference.trim()) {
      lines.push(`*Referência:* ${form.reference.trim()}`);
    }
  }

  lines.push(`*Pagamento:* ${PAYMENT_LABELS[form.payment]}`);
  if (form.payment === 'dinheiro' && form.changeFor.trim()) {
    lines.push(`*Troco para:* ${form.changeFor.trim()}`);
  }

  lines.push('');
  lines.push('*Itens do pedido:*');

  items.forEach((item, index) => {
    const lineTotal = formatPrice(item.unitPrice * item.quantity);
    if (item.type === 'custom') {
      lines.push(
        `${index + 1}. *${item.quantity}x ${item.name}* — ${lineTotal}`
      );
      const freeTops = (item.toppings ?? []).filter((t) => t.isFree);
      const paidTops = (item.toppings ?? []).filter((t) => !t.isFree);
      if (freeTops.length > 0) {
        lines.push(
          `   • Acompanhamentos grátis: ${freeTops.map((t) => t.name).join(', ')}`
        );
      }
      if (paidTops.length > 0) {
        lines.push(
          `   • Adicionais pagos: ${paidTops
            .map((t) => `${t.name} (+${formatPrice(t.price)})`)
            .join(', ')}`
        );
      }
      if (item.cremes && item.cremes.length > 0) {
        lines.push(
          `   • Cremes: ${item.cremes
            .map((c) => `${c.name} (+${formatPrice(c.price)})`)
            .join(', ')}`
        );
      }
      if (item.notes && item.notes.trim()) {
        lines.push(`   • Obs.: ${item.notes.trim()}`);
      }
    } else {
      lines.push(
        `${index + 1}. *${item.quantity}x ${item.name}* — ${lineTotal}`
      );
    }
  });

  if (form.notes.trim()) {
    lines.push('');
    lines.push(`*Observações gerais:* ${form.notes.trim()}`);
  }

  lines.push('');
  if (form.mode === 'entrega' && deliveryFee > 0) {
    lines.push(`Subtotal: ${formatPrice(subtotal)}`);
    lines.push(`Taxa de entrega: ${formatPrice(deliveryFee)}`);
  }
  lines.push(`*Total: ${formatPrice(total)}*`);
  lines.push('');
  lines.push('_(Pedido demonstrativo gerado pelo cardápio digital Açaíê)_');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

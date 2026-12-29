import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AcaiBuilderModal } from './components/AcaiBuilderModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { StoreInfo } from './components/StoreInfo';
import { Toast } from './components/Toast';
import { ACAI_SIZES, CATEGORY_LABELS } from './data/menu';
import type {
  AcaiSizeOption,
  CartItem,
  MenuCategory,
  ProductItem,
} from './types/order';
import {
  calculateCartCount,
  calculateCartTotal,
  formatPrice,
} from './utils/currency';

const CART_STORAGE_KEY = 'acaie_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('todos');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);

  const [builderOpen, setBuilderOpen] = useState(false);
  const [builderSize, setBuilderSize] = useState<AcaiSizeOption>(ACAI_SIZES[1]);
  const [editingCartItem, setEditingCartItem] = useState<CartItem | null>(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignora erro de quota em modo privado
    }
  }, [cart]);

  const showToast = useCallback((text: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(text);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const cartCount = useMemo(() => calculateCartCount(cart), [cart]);
  const cartTotal = useMemo(() => calculateCartTotal(cart), [cart]);

  const openBuilderWithSize = useCallback((size: AcaiSizeOption) => {
    setEditingCartItem(null);
    setBuilderSize(size);
    setBuilderOpen(true);
  }, []);

  const handleConfirmBuilder = useCallback(
    (item: CartItem, isEditing: boolean) => {
      setCart((prev) => {
        if (isEditing) {
          return prev.map((existing) =>
            existing.cartId === item.cartId ? item : existing
          );
        }
        return [...prev, item];
      });
      setBuilderOpen(false);
      setEditingCartItem(null);
      showToast(
        isEditing
          ? `${item.sizeLabel ?? 'Açaí'} atualizado no pedido`
          : `${item.name} adicionado ao pedido`
      );
      if (isEditing) {
        setCartOpen(true);
      }
    },
    [showToast]
  );

  const handleAddProduct = useCallback(
    (product: ProductItem) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.type === 'product' && item.productId === product.id
        );
        if (existingIndex !== -1) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        const nextItem: CartItem = {
          cartId: `prod-${product.id}`,
          type: 'product',
          productId: product.id,
          name: product.name,
          categoryLabel: CATEGORY_LABELS[product.category],
          image: product.image,
          artwork: product.artwork,
          baseUnitPrice: product.price,
          unitPrice: product.price,
          quantity: 1,
        };
        return [...prev, nextItem];
      });
      showToast(`${product.name} adicionado ao pedido`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback(
    (cartId: string) => {
      setCart((prev) => prev.filter((item) => item.cartId !== cartId));
      showToast('Item removido do pedido');
    },
    [showToast]
  );

  const handleEditCustomItem = useCallback((item: CartItem) => {
    const matchedSize =
      ACAI_SIZES.find((s) => s.id === item.sizeId) ?? ACAI_SIZES[1];
    setCartOpen(false);
    setEditingCartItem(item);
    setBuilderSize(matchedSize);
    setBuilderOpen(true);
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
    showToast('Pedido limpo');
  }, [showToast]);

  const handleOpenCheckout = useCallback(() => {
    setCartOpen(false);
    setCheckoutOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-cream-canvas text-acai-deep">
      <Header
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigateSection={() => setActiveCategory('todos')}
      />

      <main className={cartCount > 0 ? 'pb-20 md:pb-0' : ''}>
        <Hero onStartBuilder={() => openBuilderWithSize(ACAI_SIZES[1])} />

        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onCustomizeSize={openBuilderWithSize}
          onAddProduct={handleAddProduct}
        />

        <StoreInfo />
      </main>

      {/* Barra fixa inferior no celular quando há itens no carrinho */}
      {cartCount > 0 && !builderOpen && !cartOpen && !checkoutOpen && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-lilac-border bg-cream-surface/95 px-4 py-2.5 shadow-[0_-4px_16px_rgba(43,15,54,0.08)] backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex min-h-[48px] w-full items-center justify-between rounded-full bg-acai-primary px-5 text-sm font-semibold text-white transition-colors active:scale-[0.99] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Ver pedido ({cartCount})
            </span>
            <span className="font-bold tabular-nums">
              {formatPrice(cartTotal)}
            </span>
          </button>
        </div>
      )}

      {/* Modal de personalização Monte seu açaí */}
      <AcaiBuilderModal
        isOpen={builderOpen}
        initialSize={builderSize}
        editingItem={editingCartItem}
        onClose={() => {
          setBuilderOpen(false);
          setEditingCartItem(null);
        }}
        onConfirm={handleConfirmBuilder}
      />

      {/* Gaveta do carrinho */}
      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onEditCustomItem={handleEditCustomItem}
        onClearCart={handleClearCart}
        onCheckout={handleOpenCheckout}
      />

      {/* Finalização pelo WhatsApp */}
      <CheckoutModal
        isOpen={checkoutOpen}
        items={cart}
        onClose={() => setCheckoutOpen(false)}
        onBackToCart={() => {
          setCheckoutOpen(false);
          setCartOpen(true);
        }}
      />

      <Toast message={toastMessage} />
    </div>
  );
}

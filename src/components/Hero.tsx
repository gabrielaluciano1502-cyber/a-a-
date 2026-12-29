import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/menu';
import { useState } from 'react';

interface HeroProps {
  onStartBuilder: () => void;
}

export function Hero({ onStartBuilder }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-lilac-border bg-cream-canvas"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Coluna de texto */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm font-medium text-acai-soft">
            Açaí artesanal · Feito na hora · Retirada ou entrega
          </p>

          <h1
            className="mt-4 font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.02em] text-acai-deep"
            style={{ textWrap: 'balance' }}
          >
            Seu momento mais gostoso começa aqui.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-acai-muted sm:text-[1.0625rem]">
            Açaí cremoso, combinações irresistíveis e do seu jeito. Monte seu
            copo favorito e peça sem complicação!
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartBuilder}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-acai-primary px-7 py-3 text-base font-semibold text-white transition-all hover:bg-acai-hover active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              Monte seu açaí
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#especiais"
              className="inline-flex min-h-[48px] items-center justify-center px-2 text-sm font-semibold text-acai-primary underline-offset-4 transition-colors hover:text-acai-deep hover:underline whitespace-nowrap"
            >
              Ver combinações especiais
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-lilac-border pt-6 text-sm text-acai-muted">
            <span>Tamanhos 300, 500 e 700 ml</span>
            <span aria-hidden="true" className="hidden sm:inline text-lilac-accent">
              ·
            </span>
            <span>Até 5 acompanhamentos grátis</span>
            <span aria-hidden="true" className="hidden sm:inline text-lilac-accent">
              ·
            </span>
            <span>Pedido direto pelo WhatsApp</span>
          </div>
        </div>

        {/* Coluna de imagem */}
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-lilac-tint lg:h-full lg:aspect-auto lg:min-h-[400px]">
            {!imageError ? (
              <img
                src={HERO_IMAGE}
                alt="Tigela de açaí cremoso Açaíê com morangos frescos, banana, granola crocante, leite em pó e leite condensado"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-lilac-tint to-[#E4D5F0] p-8 text-center">
                <span className="font-display text-3xl font-bold text-acai-primary">
                  AÇAÍÊ
                </span>
                <span className="mt-2 text-sm text-acai-muted">
                  Açaí cremoso com frutas frescas e granola
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

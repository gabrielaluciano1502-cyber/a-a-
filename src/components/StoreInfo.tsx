import { Clock, MapPin, MessageCircle, Truck } from 'lucide-react';
import { STORE_CONFIG } from '../data/menu';
import { buildWhatsAppUrl } from '../utils/currency';

export function StoreInfo() {
  const contactUrl = buildWhatsAppUrl(
    `Olá! Vim pelo cardápio digital demonstrativo da ${STORE_CONFIG.brandName} e gostaria de tirar uma dúvida.`
  );

  return (
    <section
      id="informacoes"
      className="scroll-mt-20 border-t border-lilac-border bg-lilac-tint/55"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-acai-deep">
              Informações da loja
            </h2>
            <p className="mt-1.5 text-sm text-acai-muted">
              Horários, entrega e canais de atendimento. Dados fictícios para
              demonstração de portfólio.
            </p>
          </div>

          <a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-acai-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-acai-hover whitespace-nowrap self-start sm:self-auto"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {/* Horários */}
          <div className="rounded-3xl border border-lilac-border bg-cream-surface p-6">
            <div className="flex items-center gap-2.5 text-acai-primary">
              <Clock className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-acai-deep">
                Horário de funcionamento
              </h3>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              {STORE_CONFIG.hours.map((entry) => (
                <div
                  key={entry.days}
                  className="flex items-center justify-between gap-3 border-b border-lilac-border/70 pb-2 last:border-none last:pb-0"
                >
                  <dt className="text-acai-muted">{entry.days}</dt>
                  <dd className="font-semibold text-acai-deep tabular-nums">
                    {entry.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Endereço */}
          <div className="rounded-3xl border border-lilac-border bg-cream-surface p-6">
            <div className="flex items-center gap-2.5 text-acai-primary">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-acai-deep">
                Endereço
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-acai-deep">
              {STORE_CONFIG.address.street}
            </p>
            <p className="mt-1 text-sm text-acai-muted">
              {STORE_CONFIG.address.cityState}
            </p>
            <p className="mt-3 text-xs text-acai-muted">
              {STORE_CONFIG.address.note}
            </p>
          </div>

          {/* Entrega e retirada */}
          <div className="rounded-3xl border border-lilac-border bg-cream-surface p-6">
            <div className="flex items-center gap-2.5 text-acai-primary">
              <Truck className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-acai-deep">
                Entrega e retirada
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-acai-muted">
              <li>
                <strong className="font-semibold text-acai-deep">Entrega:</strong>{' '}
                tempo médio de {STORE_CONFIG.deliveryEstimate}.
              </li>
              <li>
                <strong className="font-semibold text-acai-deep">Retirada:</strong>{' '}
                pronto em cerca de {STORE_CONFIG.pickupEstimate}.
              </li>
              <li>
                <strong className="font-semibold text-acai-deep">Pagamento:</strong>{' '}
                Pix, dinheiro ou cartão.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Rodapé limpo */}
      <footer className="border-t border-lilac-border bg-cream-canvas">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-lg font-bold text-acai-deep">
              {STORE_CONFIG.brandName}
            </span>
            <span aria-hidden="true" className="text-lilac-accent">
              ·
            </span>
            <span className="text-xs text-acai-muted">
              Projeto demonstrativo de cardápio digital
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-acai-muted">
            {STORE_CONFIG.socials.map((social) => (
              <span key={social.label}>
                {social.label}:{' '}
                <strong className="font-medium text-acai-deep">
                  {social.handle}
                </strong>{' '}
                (demo)
              </span>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}

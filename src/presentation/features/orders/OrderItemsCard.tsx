import { Link } from 'react-router-dom'
import type { Order } from '../../../domain/orders/types'
import type { Locale } from '../../../shared/i18n'
import { useTranslation } from '../../../shared/i18n'
import { formatOrderMoney, hasItemDiscount, isZeroAmount } from './order-display'

interface OrderItemsCardProps {
  order: Order
  locale: Locale
}

const headerClassName = 'shrink-0 text-[13px] font-bold text-muted'

export function OrderItemsCard({ order, locale }: OrderItemsCardProps) {
  const { t } = useTranslation()

  return (
    <section className="flex flex-col gap-4 rounded-xl border border-field-border bg-white p-4 sm:p-6">
      <h2 className="font-heading text-xl font-bold text-accent">{t('orders.details.items.title')}</h2>

      <div className="flex w-full flex-col">
        <div className="flex flex-col">
          <div className="hidden w-full items-center gap-4 border-b border-field-border pb-3 sm:flex">
            <p className={`${headerClassName} min-w-0 flex-1`}>
              {t('orders.details.items.product')}
            </p>
            <p className={`${headerClassName} w-[110px]`}>{t('orders.details.items.price')}</p>
            <p className={`${headerClassName} w-[60px] text-center`}>
              {t('orders.details.items.quantity')}
            </p>
            <p className={`${headerClassName} w-[110px] text-right`}>
              {t('orders.details.items.lineTotal')}
            </p>
          </div>

          {order.items.map((item) => {
            const discounted = hasItemDiscount(item)
            const productPath = `/products/${item.productId}`
            return (
              <div
                key={item.id}
                className="flex w-full flex-col gap-3 border-b border-field-border py-4 last:border-b-0 sm:flex-row sm:items-start sm:gap-4"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <Link to={productPath} tabIndex={-1} aria-hidden="true" className="shrink-0">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name[locale]}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="size-14 shrink-0 rounded-md object-cover"
                    />
                  ) : (
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-md bg-surface-soft text-muted">
                      <svg className="size-5" aria-hidden="true">
                        <use href="#image-icon" />
                      </svg>
                    </div>
                  )}
                  </Link>
                  <div className="flex min-w-0 flex-col gap-1">
                    <Link
                      to={productPath}
                      className="text-sm font-semibold text-accent hover:underline"
                    >
                      {item.name[locale]}
                    </Link>
                    {item.options.length > 0 ? (
                      <ul className="flex flex-col gap-0.5">
                        {item.options.map((option) => (
                          <li key={`${option.label.ro}-${option.value.ro}`} className="text-xs text-ink">
                            {option.label[locale]}: {option.value[locale]}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {item.sku ? (
                      <p className="text-xs text-ink">
                        {t('orders.details.items.sku')}: {item.sku}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-start gap-3 pl-[68px] sm:contents">
                <div className="flex shrink-0 flex-col gap-0.5 sm:w-[110px]">
                  <p className="text-sm font-semibold text-accent">
                    {formatOrderMoney(item.unitPrice)}
                  </p>
                  {discounted ? (
                    <p className="text-xs text-ink line-through">
                      {formatOrderMoney(item.regularUnitPrice)}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 text-center text-sm text-accent sm:w-[60px]">
                  <span className="sm:hidden">× </span>
                  {item.quantity}
                </p>
                <p className="ml-auto shrink-0 text-right text-sm font-semibold text-accent sm:ml-0 sm:w-[110px]">
                  {formatOrderMoney(item.lineTotal)}
                </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <dl className="ms-auto flex w-full max-w-xs flex-col gap-2 border-t border-field-border pt-4">
        <div className="flex justify-between text-sm text-ink">
          <dt>{t('orders.details.totals.subtotal')}</dt>
          <dd className="font-semibold text-accent">{formatOrderMoney(order.subtotal)}</dd>
        </div>
        <div className="flex justify-between text-sm text-ink">
          <dt>{t('orders.details.totals.deliveryCost')}</dt>
          <dd className="font-semibold text-accent">
            {isZeroAmount(order.deliveryCost)
              ? t('orders.details.totals.free')
              : formatOrderMoney(order.deliveryCost)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-field-border pt-2 text-base">
          <dt className="font-semibold text-accent">{t('orders.details.totals.total')}</dt>
          <dd className="font-bold text-accent">{formatOrderMoney(order.total)}</dd>
        </div>
      </dl>
    </section>
  )
}

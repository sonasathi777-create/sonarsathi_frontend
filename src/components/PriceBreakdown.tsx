import type { Product } from '../data/catalogue'
import './price-breakdown.css'

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const amount = (paise: number) => currency.format(paise / 100)
export default function PriceBreakdown({ product }: { product: Product }) {
  const quote = product.priceSnapshot
  const rows: [string, number][] = quote?.mode === 'breakdown' ? [
    ['Metal value', quote.goldValuePaise || 0], ['Making charges', quote.makingChargePaise || 0], ['Making discount', -(quote.makingDiscountPaise || 0)], ['Stone charges', quote.stoneChargesPaise || 0], ['Subtotal', quote.subtotalPaise || 0], [quote.taxConfig?.estimated ? 'Estimated tax' : quote.taxConfig?.label || 'Configured tax', quote.taxPaise || 0], ['Selling discount', -quote.sellingDiscountPaise],
  ] : [['Jeweller listed price', quote?.actualPricePaise ?? Math.round(product.price * 100)], ['Selling discount', -(quote?.sellingDiscountPaise || 0)]]
  return <section className="price-breakdown" aria-label="Price breakdown"><div className="price-breakdown-heading"><h2>Price Breakdown</h2></div><div className="price-breakdown-scroll"><table><caption className="price-breakdown-caption">Indicative price for {product.name}</caption><thead><tr><th scope="col">Component</th><th scope="col">Value</th></tr></thead><tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{amount(value)}</td></tr>)}</tbody><tfoot><tr><th scope="row">Listed total</th><td>{amount(quote?.finalPricePaise ?? Math.round(product.price * 100))}</td></tr></tfoot></table></div>{quote?.appliedRate && <p>{quote.appliedRate.source}{quote.appliedRate.estimated ? ' - Purity-adjusted estimate' : ''}{quote.appliedRate.stale ? ' - Stale quotation' : ''}: {amount(quote.appliedRate.ratePaise)}/g</p>}<p className="catalogue-note">Confirm current availability and final pricing with your jeweller.</p></section>
}

import './catalogue-skeleton.css'

export function CatalogueLoadingBar() {
  return <div className="catalogue-loading-bar" role="progressbar" aria-label="Loading jewellery and jewellers"><span /></div>
}

export function SkeletonTabs() {
  return <div className="catalogue-skeleton-tabs" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <span className="catalogue-skeleton-block" key={index} />)}</div>
}

export default function CatalogueSkeleton({ kind = 'product', count = 6, className = '', label = 'Loading jewellery' }: { kind?: 'product' | 'shop'; count?: number; className?: string; label?: string }) {
  return <div className={`catalogue-skeleton-grid ${className}`} role="status" aria-label={label} aria-busy="true">
    <span className="catalogue-skeleton-sr">{label}…</span>
    {Array.from({ length: count }, (_, index) => <div className={`catalogue-skeleton-card catalogue-skeleton-${kind}`} key={index} aria-hidden="true">
      <div className="catalogue-skeleton-block catalogue-skeleton-photo" />
      <div className="catalogue-skeleton-copy"><div className="catalogue-skeleton-block catalogue-skeleton-line short" /><div className="catalogue-skeleton-block catalogue-skeleton-line title" /><div className="catalogue-skeleton-block catalogue-skeleton-line" /><div className="catalogue-skeleton-block catalogue-skeleton-line short" />{kind === 'shop' && <div className="catalogue-skeleton-block catalogue-skeleton-button" />}</div>
    </div>)}
  </div>
}

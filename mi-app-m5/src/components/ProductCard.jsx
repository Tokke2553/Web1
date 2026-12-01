function ProductCard({ product }) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-moss dark:bg-white/5">
        <img
          alt={product.imageAlt}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          decoding="async"
          height="1125"
          loading="lazy"
          src={product.image}
          width="900"
        />
        <span className="absolute left-3 top-3 bg-paper/95 px-2.5 py-1.5 text-[9px] font-semibold tracking-[0.13em] text-ink sm:left-4 sm:top-4 sm:text-[10px]">
          PIEZA ÚNICA
        </span>
        <span className="absolute bottom-3 right-3 bg-ink/85 px-2.5 py-1.5 text-[9px] font-medium tracking-[0.08em] text-paper sm:bottom-4 sm:right-4 sm:text-[10px]">
          {product.category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div className="min-w-0">
          <h3 className="font-display text-xl leading-tight sm:text-2xl">{product.name}</h3>
          <p className="mt-1 text-[11px] text-muted sm:text-xs">{product.detail}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-olive dark:text-moss">
            {product.condition}
          </p>
        </div>
        <p className="shrink-0 pt-1 text-sm font-semibold tabular-nums">{product.price}</p>
      </div>
    </article>
  )
}

export default ProductCard

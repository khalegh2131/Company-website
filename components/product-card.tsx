import Link from "next/link";
import { ProductVisual } from "@/components/product-visual";
import { AddToCartButton } from "@/components/add-to-cart";
import { iconForCategory } from "@/components/category-icon";
import { formatPrice, stockState } from "@/lib/utils";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { ProductRow } from "@/lib/queries";

export function ProductCard({ product, locale, t }: { product: ProductRow; locale: Locale; t: Dictionary }) {
  const name = (locale === "fa" ? product.name_fa : product.name_en) || product.name_fa;
  const unit = locale === "fa" ? product.unit_fa : product.unit_en;
  const stock = stockState(product.stock);
  const stockLabel =
    stock === "in" ? t.common.inStock : stock === "low" ? t.common.lowStock : t.common.outOfStock;
  const href = `/${locale}/products/${product.slug}`;

  return (
    <article className="product-card">
      <Link href={href} aria-label={name}>
        <ProductVisual
          image={product.image}
          brand={product.brand}
          sku={product.sku}
          categorySlug={product.category_slug}
          featured={product.featured === 1}
          featuredLabel={locale === "fa" ? "ویژه" : "Featured"}
        />
      </Link>
      <div className="product-body">
        <div className="product-brand">
          <span>{product.brand}</span>
          <span style={{ letterSpacing: 0 }}>{locale === "fa" ? product.category_fa : product.category_en}</span>
        </div>
        <h3 className="product-name">
          <Link href={href}>{name}</Link>
        </h3>
        <div className="product-sku mono">
          {t.common.sku}: {product.sku}
        </div>
        <div className="product-foot">
          <div>
            {product.price ? (
              <div className="price-value">
                {formatPrice(product.price, locale)}
                <span className="price-unit">{t.common.toman}</span>
              </div>
            ) : (
              <div className="price-request">{t.common.callForPrice}</div>
            )}
            <div style={{ fontSize: 10, color: "var(--steel)", marginTop: 2 }}>{stockLabel}</div>
          </div>
          <AddToCartButton
            compact
            label={t.common.addToCart}
            addedLabel={t.common.added}
            item={{
              id: product.id,
              slug: product.slug,
              sku: product.sku,
              name,
              brand: product.brand,
              price: product.price,
              unit,
              minQty: product.min_qty,
              icon: iconForCategory(product.category_slug),
              image: product.image,
            }}
          />
        </div>
      </div>
    </article>
  );
}

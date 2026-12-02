import { CategoryIcon, iconForCategory } from "@/components/category-icon";

type Props = {
  image?: string | null;
  brand?: string;
  sku?: string;
  categorySlug?: string | null;
  icon?: string | null;
  size?: number;
  featured?: boolean;
  featuredLabel?: string;
};

export function ProductVisual({ image, brand, sku, categorySlug, icon, size = 92, featured, featuredLabel }: Props) {
  return (
    <div className="product-visual">
      {featured ? <span className="pv-flag">{featuredLabel}</span> : null}
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={sku || "product"} loading="lazy" />
      ) : (
        <span className="pv-icon">
          <CategoryIcon icon={icon || iconForCategory(categorySlug)} size={size} />
        </span>
      )}
      <span className="pv-code">{brand}</span>
      <span className="pv-index mono">{sku}</span>
    </div>
  );
}

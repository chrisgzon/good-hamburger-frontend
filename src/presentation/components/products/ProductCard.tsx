import { Product } from "domain/entities/Product";
import "./ProductCard.scss";

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onToggle: (product: Product) => void;
}

export function ProductCard({ product, isSelected, onToggle }: ProductCardProps) {
  return (
    <button
      type="button"
      className={`product-card${isSelected ? " product-card--selected" : ""}`}
      onClick={() => onToggle(product)}
      aria-pressed={isSelected}
    >
      <span className="product-card__name">{product.name}</span>
      <span className="product-card__price">${product.price.toFixed(2)}</span>
      <span className="product-card__action">{isSelected ? "Added" : "Add"}</span>
    </button>
  );
}

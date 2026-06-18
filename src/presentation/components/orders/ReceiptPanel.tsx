import { Product } from "domain/entities/Product";
import { OrderPreview } from "domain/usecases/orders/PreviewOrderUseCase";
import "./ReceiptPanel.scss";

interface ReceiptPanelProps {
  items: Product[];
  preview: OrderPreview;
  onRemove: (product: Product) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  isEditing: boolean;
  errorMessage: string | null;
}

export function ReceiptPanel({
  items,
  preview,
  onRemove,
  onSubmit,
  isSubmitting,
  isEditing,
  errorMessage,
}: ReceiptPanelProps) {
  const canSubmit = items.length > 0 && preview.errors.length === 0 && !isSubmitting;

  return (
    <aside className="receipt">
      <div className="receipt__paper">
        <header className="receipt__header">
          <p className="receipt__brand">Good Hamburger</p>
          <p className="receipt__subtitle">{isEditing ? "Editing order" : "New order"}</p>
        </header>

        <div className="receipt__items">
          {items.length === 0 && <p className="receipt__empty">No items yet. Tap a product to add it.</p>}
          {items.map((item) => (
            <div key={item.id} className="receipt__line">
              <span className="receipt__line-name">{item.name}</span>
              <span className="receipt__line-price">${item.price.toFixed(2)}</span>
              <button
                type="button"
                className="receipt__line-remove"
                onClick={() => onRemove(item)}
                aria-label={`Remove ${item.name}`}
              >
                &times;
              </button>
            </div>
          ))}
        </div>

        {preview.errors.length > 0 && (
          <ul className="receipt__rules">
            {preview.errors.map((error) => (
              <li key={error.code}>{error.message}</li>
            ))}
          </ul>
        )}

        <div className="receipt__totals">
          <div className="receipt__totals-row">
            <span>Subtotal</span>
            <span>${preview.total.toFixed(2)}</span>
          </div>
          {preview.discountPercentage > 0 && (
            <div className="receipt__totals-row receipt__totals-row--discount">
              <span>Discount ({preview.discountPercentage}%)</span>
              <span>-${preview.discountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="receipt__totals-row receipt__totals-row--final">
            <span>Total</span>
            <span>${preview.finalTotal.toFixed(2)}</span>
          </div>
        </div>

        {errorMessage && <p className="receipt__error">{errorMessage}</p>}

        <button type="button" className="receipt__submit" onClick={onSubmit} disabled={!canSubmit}>
          {isSubmitting ? "Placing order..." : isEditing ? "Save changes" : "Place order"}
        </button>
      </div>
    </aside>
  );
}

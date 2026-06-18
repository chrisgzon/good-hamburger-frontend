import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CategoryId } from "domain/enums/Category";
import { Order } from "domain/entities/Order";
import { useProducts } from "presentation/hooks/useProducts";
import { useOrderBuilder } from "presentation/hooks/useOrderBuilder";
import { CategoryTabs } from "presentation/components/products/CategoryTabs";
import { ProductCard } from "presentation/components/products/ProductCard";
import { ReceiptPanel } from "presentation/components/orders/ReceiptPanel";
import { Spinner } from "presentation/components/common/Spinner";
import { ErrorBanner } from "presentation/components/common/ErrorBanner";
import "./NewOrderView.scss";

interface NavigationState {
  editingOrder?: Order;
}

export function NewOrderView() {
  const location = useLocation();
  const navigate = useNavigate();
  const editingOrder = (location.state as NavigationState | null)?.editingOrder;

  const [category, setCategory] = useState<CategoryId>(CategoryId.Sandwiches);
  const { products, isLoading, error } = useProducts(category);

  const {
    selected,
    toggleProduct,
    preview,
    placeOrder,
    isSubmitting,
    submitError,
    editingOrderId,
    cancelEditing,
  } = useOrderBuilder({
    editingOrderId: editingOrder?.id,
    initialProducts: editingOrder?.products,
  });

  const [confirmation, setConfirmation] = useState<string | null>(null);

  // Consume the navigation state once so refreshing or revisiting "/" doesn't
  // keep re-entering edit mode.
  useEffect(() => {
    if (!editingOrder) return;
    navigate(location.pathname, { replace: true, state: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingOrder]);

  const handleSubmit = async () => {
    const summary = await placeOrder();
    if (summary) {
      setConfirmation(
        editingOrderId
          ? `Order #${summary.id} updated.`
          : `Order #${summary.id} placed — total $${summary.finalTotal.toFixed(2)}.`
      );
    }
  };

  return (
    <div className="new-order">
      <section className="new-order__menu">
        <div className="new-order__heading">
          <h1>Build your order</h1>
          {editingOrderId && (
            <button type="button" className="new-order__cancel-edit" onClick={cancelEditing}>
              Cancel edit
            </button>
          )}
        </div>

        <CategoryTabs active={category} onChange={setCategory} />

        {isLoading && <Spinner label="Loading menu..." />}
        {error && <ErrorBanner message={error} />}

        {!isLoading && !error && (
          <div className="new-order__grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isSelected={selected.some((item) => item.id === product.id)}
                onToggle={toggleProduct}
              />
            ))}
          </div>
        )}

        {confirmation && <p className="new-order__confirmation">{confirmation}</p>}
      </section>

      <ReceiptPanel
        items={selected}
        preview={preview}
        onRemove={toggleProduct}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        isEditing={Boolean(editingOrderId)}
        errorMessage={submitError}
      />
    </div>
  );
}

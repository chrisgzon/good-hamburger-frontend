import { useNavigate } from "react-router-dom";
import { Order } from "domain/entities/Order";
import { useOrderHistory } from "presentation/hooks/useOrderHistory";
import { OrderHistoryTable } from "presentation/components/orders/OrderHistoryTable";
import { Spinner } from "presentation/components/common/Spinner";
import { ErrorBanner } from "presentation/components/common/ErrorBanner";
import "./OrderHistoryView.scss";

export function OrderHistoryView() {
  const navigate = useNavigate();
  const { orders, isLoading, error, removeOrder } = useOrderHistory();

  const handleEdit = (order: Order) => {
    navigate("/", { state: { editingOrder: order } });
  };

  const handleDelete = async (id: number) => {
    if (window.confirm(`Delete order #${id}? This cannot be undone.`)) {
      await removeOrder(id);
    }
  };

  return (
    <div className="order-history-view">
      <h1>Order history</h1>
      {isLoading && <Spinner label="Loading orders..." />}
      {error && <ErrorBanner message={error} />}
      {!isLoading && !error && (
        <OrderHistoryTable orders={orders} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </div>
  );
}

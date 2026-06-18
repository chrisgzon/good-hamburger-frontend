import { Order } from "domain/entities/Order";
import "./OrderHistoryTable.scss";

interface OrderHistoryTableProps {
  orders: Order[];
  onEdit: (order: Order) => void;
  onDelete: (id: number) => void;
}

export function OrderHistoryTable({ orders, onEdit, onDelete }: OrderHistoryTableProps) {
  if (orders.length === 0) {
    return <p className="order-history__empty">No orders yet. Place your first one from the New order tab.</p>;
  }

  return (
    <table className="order-history">
      <thead>
        <tr>
          <th>Order</th>
          <th>Items</th>
          <th>Discount</th>
          <th>Total</th>
          <th>Placed</th>
          <th aria-label="Actions" />
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>#{order.id}</td>
            <td>{order.products.map((product) => product.name).join(", ")}</td>
            <td>{order.discountPercentage > 0 ? `${order.discountPercentage}%` : "—"}</td>
            <td>${order.finalTotal.toFixed(2)}</td>
            <td>{order.createdAt.toLocaleDateString()}</td>
            <td className="order-history__actions">
              <button type="button" onClick={() => onEdit(order)}>
                Edit
              </button>
              <button type="button" className="order-history__delete" onClick={() => onDelete(order.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

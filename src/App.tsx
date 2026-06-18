import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "presentation/components/layout/Layout";
import { NewOrderView } from "presentation/views/NewOrderView";
import { OrderHistoryView } from "presentation/views/OrderHistoryView";

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<NewOrderView />} />
          <Route path="/orders" element={<OrderHistoryView />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

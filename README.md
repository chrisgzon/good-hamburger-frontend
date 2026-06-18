# Good Hamburger — Frontend

React + TypeScript client for the [GoodHamburger](https://github.com/chrisgzon/GoodHamburger) .NET 8 API. Built with Create React App, plain CSS/SCSS, and axios.

## Architecture

The source under `src/` is split into three layers, the same separation of concerns the backend itself uses (`GoodHamburger.Domain` / `GoodHamburger.Application` / `GoodHamburger.Infrastructure` + API):

```
src/
  domain/            Framework-agnostic core. No axios, no React, no JSON here.
    entities/        Product, Order, OrderSummary
    enums/            CategoryId, ExtraProductId (mirror the backend's enums)
    errors/           DomainError
    repositories/     IProductRepository, IOrderRepository — interfaces only (ports)
    usecases/         One class per business operation (GetOrdersUseCase,
                       CreateOrderUseCase, PreviewOrderUseCase, ...). They depend
                       only on the repository interfaces above, never on axios.

  application/        Implementation details that make the domain layer work.
    models/           DTOs — the exact wire format of the API (ProductDto, OrderDto,
                       OrderRequestDto, ApiProblemDetails, ...)
    mappers/           DTO <-> domain entity conversion
    services/          httpClient (axios instance) and ApiError (normalizes any
                       failed request, including the API's ProblemDetails responses)
    repositories/      ProductRepository, OrderRepository — concrete classes that
                       implement the domain's repository interfaces using axios

  presentation/        Everything React.
    components/        Reusable UI pieces (ProductCard, ReceiptPanel, ...)
    views/              Pages (NewOrderView, OrderHistoryView)
    hooks/              useProducts, useOrderBuilder, useOrderHistory — connect
                       React state to the use cases

  container.ts          Composition root: the one file that wires concrete
                       repositories into use cases. Presentation code only ever
                       imports from `container`, never from `application/` directly.
```

The dependency direction always points inward: `presentation -> container -> domain`, with `application` plugged in only at the composition root. That's what lets `PreviewOrderUseCase` exist with zero I/O — it's pure business logic (mirrors the discount/validation rules in the backend's `OrderEntity`) used to give instant feedback in the UI, while the backend remains the source of truth for anything actually persisted.

## API mapping

| Use case | HTTP call |
|---|---|
| `GetProductsByCategoryUseCase` | `GET /products/sandwiches`, `GET /products/extras` |
| `GetAllProductsUseCase` | `GET /products` |
| `GetOrdersUseCase` | `GET /orders` |
| `CreateOrderUseCase` | `POST /orders` |
| `UpdateOrderUseCase` | `PUT /orders/{id}` |
| `DeleteOrderUseCase` | `DELETE /orders/{id}` |

## Running it

1. Start the backend (from the `GoodHamburger` repo, `./GoodHamurger` folder):
   ```
   dotnet run --launch-profile http
   ```
   This serves the API at `http://localhost:5275`.

2. Install and start the frontend:
   ```
   npm install
   npm start
   ```
   Opens at `http://localhost:3000`.

### Why there's a `"proxy"` field in package.json

The backend calls `app.UseCors()` without ever registering a named CORS policy, so requests from `http://localhost:3000` will be blocked by the browser. Rather than touching the backend, `package.json` sets `"proxy": "http://localhost:5275"`, and `httpClient` defaults its `baseURL` to `""` (relative). In dev, CRA's webpack-dev-server transparently forwards any unrecognized request (like `/orders`) to that target — same-origin as far as the browser is concerned, no CORS involved.

If you'd rather call the API directly (e.g. its HTTPS profile, a Dockerized instance, or a real deployment), copy `.env.example` to `.env` and set `REACT_APP_API_URL` to an absolute URL — just make sure the backend's CORS policy allows your frontend's origin in that case.

## Notable UI decisions

- The order builder (`/`) and order history (`/orders`) are separate routes via `react-router-dom`.
- The order summary is styled as a torn receipt (perforated top edge, monospaced totals, zig-zag bottom) to lean into the "Good Hamburger" theme rather than a generic card.
- Editing an order from history pre-fills the builder via router state and switches `CreateOrderUseCase` for `UpdateOrderUseCase` on submit — no separate edit screen needed.
- Client-side validation (no products / duplicate products / more than one sandwich) mirrors the backend's rules so the UI can disable "Place order" and explain why before a request is even sent; the backend's response is still authoritative.

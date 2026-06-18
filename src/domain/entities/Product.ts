/**
 * Core business object for a menu item.
 * Mirrors the shape the backend's ProductEntity exposes through ProductDto,
 * but lives in the domain layer with zero knowledge of HTTP or JSON.
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  categoryId: number;
}

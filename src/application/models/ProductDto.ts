/**
 * Wire format exactly as returned by GET /products, /products/sandwiches,
 * /products/extras (GoodHamburger.BusinessLogic.Products.ProductDto).
 */
export interface ProductDto {
  id: number;
  name: string;
  price: number;
  categoryId: number;
}

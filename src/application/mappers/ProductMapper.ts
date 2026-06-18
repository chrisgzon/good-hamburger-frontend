import { Product } from "domain/entities/Product";
import { ProductDto } from "application/models/ProductDto";

export class ProductMapper {
  static toDomain(dto: ProductDto): Product {
    return {
      id: dto.id,
      name: dto.name,
      price: dto.price,
      categoryId: dto.categoryId,
    };
  }

  static toDomainList(dtos: ProductDto[]): Product[] {
    return dtos.map(ProductMapper.toDomain);
  }
}

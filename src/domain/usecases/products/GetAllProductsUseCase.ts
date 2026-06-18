import { IProductRepository } from "../../repositories/IProductRepository";
import { Product } from "../../entities/Product";

export class GetAllProductsUseCase {
  constructor(private readonly productRepository: IProductRepository) {}

  execute(): Promise<Product[]> {
    return this.productRepository.getAll();
  }
}

import { AxiosError } from "axios";
import { IProductRepository } from "domain/repositories/IProductRepository";
import { Product } from "domain/entities/Product";
import { CategoryId } from "domain/enums/Category";
import { ProductDto } from "application/models/ProductDto";
import { ApiProblemDetails } from "application/models/ApiProblemDetails";
import { ProductMapper } from "application/mappers/ProductMapper";
import { httpClient } from "application/services/httpClient";
import { ApiError } from "application/services/ApiError";

/**
 * Adapter that satisfies IProductRepository against the real GoodHamburger API.
 * This is the only place in the app that knows the product endpoints exist.
 */
export class ProductRepository implements IProductRepository {
  async getAll(): Promise<Product[]> {
    try {
      const { data } = await httpClient.get<ProductDto[]>("/Products");
      return ProductMapper.toDomainList(data);
    } catch (error) {
      throw ApiError.fromAxiosError(error as AxiosError<ApiProblemDetails>);
    }
  }

  async getByCategory(categoryId: number): Promise<Product[]> {
    const path = categoryId === CategoryId.Sandwiches ? "/Products/sandwiches" : "/Products/extras";
    try {
      const { data } = await httpClient.get<ProductDto[]>(path);
      return ProductMapper.toDomainList(data);
    } catch (error) {
      throw ApiError.fromAxiosError(error as AxiosError<ApiProblemDetails>);
    }
  }
}

// backend/business_logic/productService.js
import { productRepository } from "../data_access/productRepository.js";

export const productService = {
  async getAllProducts() {
    return await productRepository.getAll();
  },

  async getProductById(id) {
    const product = await productRepository.getById(id);
    if (!product) throw new Error("Product not found");
    return product;
  },

  async createProduct(data) {
    if (!data.name || !data.price) {
      throw new Error("Invalid product data");
    }
    return await productRepository.create(data);
  },

  async updateProduct(id, data) {
    return await productRepository.update(id, data);
  },

  async deleteProduct(id) {
    return await productRepository.delete(id);
  },
};

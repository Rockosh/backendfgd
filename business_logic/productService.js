import { productRepository } from "../data_access/productRepository.js";

export const productService = {
    async getAll() {
        return await productRepository.getAll();
    },

    async getById(id) {
        const product = await productRepository.getById(id);
        if (!product) throw new Error("Product not found");
        return product;
    },

    async create(data) {
        if (!data.name || !data.price) {
            throw new Error("Invalid product data");
        }
        return await productRepository.create(data);
    },

    async update(id, data) {
        return await productRepository.update(id, data);
    },

    async delete(id) {
        return await productRepository.delete(id);
    }
};
import { Router } from 'express';
import { productController } from '#/controllers/products.js';

export const products = Router();

products.get('/products', productController.getAll);

products.post('/products', productController.createProd);

products.get('/products/:id', productController.getProdById);

products.put('/products/:id', productController.updateProd);

products.patch('/products/:id', productController.patchProd);

products.delete('/products/:id', productController.deleteProd);

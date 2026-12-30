import { Router } from 'express';
import { productController } from '#/controllers/products.js';
import { requireAuth } from '#/middlewares/verifyAuth.js';

export const products = Router();

products.get('/products', productController.getAll);

products.get('/products/:id', productController.getProdById);

products.post('/products', requireAuth, productController.createProd);

products.put('/products/:id', requireAuth, productController.updateProd);

products.patch('/products/:id', requireAuth, productController.patchProd);

products.delete('/products/:id', requireAuth, productController.deleteProd);

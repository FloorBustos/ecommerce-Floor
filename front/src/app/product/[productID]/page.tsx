import {  getProductByID } from '@/services/productService';
import { ProductIDPageProps } from '@/types/pageProps';
import ProductDetailViews from '@/views/ProductDetailViews/ProductDetailViews';
import React from 'react'

const ProductIDPage: React.FC<ProductIDPageProps> = async ({params}) => {
    const {productID} = await params;
    const productDetail = await getProductByID(productID);
    
  return (
    <ProductDetailViews {...productDetail} />
  )
}
export default ProductIDPage;
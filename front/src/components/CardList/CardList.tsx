import { preloadProducts } from '@/lib/preloadProduct'
import React from 'react'
import ProductCard from '../card/productCard';

 const CardList = () => {
  return (
    <div>
{preloadProducts.map((product) => {
  return <ProductCard key={product.id} {...product} />;
})}
    </div>
  )
}
export default CardList;

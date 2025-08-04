import { preloadProducts } from '@/lib/preloadProduct'
import React from 'react'
import ProductCard from '../card/productCard';

const CardList = () => {
  return (
    <div className="flex flex-wrap items-center w-full justify-center gap-6 mt-10 mb-10">
        {preloadProducts.map((product) => {
  return <ProductCard key={product.id} {...product} />;
})}

    </div>
  )
}

export default CardList;
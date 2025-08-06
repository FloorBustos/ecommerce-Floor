
import React from 'react'
import ProductCard from '../card/productCard';
import { getProductsDB } from '@/services/productService';
import Link from 'next/link';

const CardList = async () => {
  const preloadProducts = await getProductsDB();
  return (
    <div className="flex flex-wrap items-center w-full justify-center gap-6 mt-10 mb-10">
        {preloadProducts.map((product) => {
  return (
    <Link key={product.id} href={`/product/${product.id}`} > 
     <ProductCard key={product.id} {...product} />
    </Link>
  )
})
}
</div>
  )
}

export default CardList;
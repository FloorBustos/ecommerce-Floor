import { ProductIDPageProps } from '@/types/pageProps';
import React from 'react'

const ProductIDPage: React.FC<ProductIDPageProps> = async ({params}) => {
    const {productID} = await params;
    
  return (
    <div>
        
        SOY EL DETALLE DE PRODUCTO {productID}

    </div>
  )
}
export default ProductIDPage;
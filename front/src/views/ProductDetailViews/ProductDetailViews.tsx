'use client'
import { useAuth } from '@/context/AuthContext'
import { IProduct } from '@/types'
import React from 'react'

const ProductDetailViews: React.FC<IProduct> = ({ name, image, description, stock, price }) => {
const {userData} = useAuth();
  const handleAddToCart = () => {
if(!userData?.token) {
  alert("Por favor, inicia sesión para agregar productos al carrito.");
} else {
  alert(`Producto ${name} agregado al carrito.`);
}
}


  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="bg-white border border-pink-200 rounded-2xl shadow-2xl shadow-pink-500/50 p-6 flex flex-col md:flex-row gap-6">
        
        {/* Imagen del producto */}
        <div className="md:w-1/2 flex justify-center items-center">
          <img
            src={image}
            alt={`Imagen de ${name}`}
            className="rounded-xl object-contain w-full h-full max-h-[350px] border-4 border-pink-300
"
          />
        </div>

        {/* Detalle del producto */}
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-2xl font-bold text-pink-600">{name}</h1>
          <p className="text-gray-700"><span className="font-semibold">Descripción:</span> {description}</p>
          <p className="text-gray-700"><span className="font-semibold">Stock:</span> {stock}</p>
          <p className="text-gray-700 text-lg"><span className="font-semibold">Precio:</span> ${price}</p>

          <button onClick={handleAddToCart} className="mt-4 px-6 py-2 bg-pink-500 text-white font-semibold rounded-lg shadow-md hover:bg-pink-600 transition duration-300">
            Agregar al carrito
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductDetailViews

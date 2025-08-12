'use client'
import { useAuth } from '@/context/AuthContext'
import { IProduct } from '@/types'
import React from 'react'
import Swal from 'sweetalert2'
import { useRouter } from 'next/navigation'

const ProductDetailViews: React.FC<IProduct> = ({ id, name, image, description, stock, price, categoryId}) => {
  const router = useRouter()
  const { userData } = useAuth();

  const handleAddToCart = () => {
    if (!userData?.token) {
      Swal.fire({
        icon: 'warning',
        title: 'Please log in',
        text: 'You must be logged in to add products to the cart.',
        confirmButtonColor: '#ec4899',
      });
    } else {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const productExists = cart.some((item: IProduct) => {
      if (item.id === id) return true;
      return false;
    })
    if (productExists) {
        Swal.fire({
          icon: 'info',
          title: 'Product already in cart',
        });
      } else {
        cart.push({
          id,
          name,
          image,
          description,
          stock,
          price,
          categoryId,
        });
        localStorage.setItem('cart', JSON.stringify(cart));
        router.push('/');
        Swal.fire({
          icon: 'success',
          title: 'Product added to cart',
          text: `${name} is already in your cart.`

        });
      }
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="bg-white border border-pink-200 rounded-2xl shadow-2xl shadow-pink-500/50 p-6 flex flex-col md:flex-row gap-6">

        {/* Product Image */}
        <div className="md:w-1/2 flex justify-center items-center">
          <img
            src={image}
            alt={`Image of ${name}`}
            className="rounded-xl object-contain w-full h-full max-h-[350px] border-4 border-pink-300"
          />
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 space-y-4">
          <h1 className="text-2xl font-bold text-pink-600">{name}</h1>
          <p className="text-gray-700"><span className="font-semibold">Description:</span> {description}</p>
          <p className="text-gray-700"><span className="font-semibold">Stock:</span> {stock}</p>
          <p className="text-gray-700 text-lg"><span className="font-semibold">Price:</span> ${price}</p>

          <button
            onClick={handleAddToCart}
            className="mt-4 px-6 py-2 bg-pink-500 text-white font-semibold rounded-lg shadow-md hover:bg-pink-600 transition duration-300"
          >
            Add to cart
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductDetailViews

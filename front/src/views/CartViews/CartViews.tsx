'use client'
import { useAuth } from "@/context/AuthContext";
import { createOrder } from "@/services/orderService";
import { IProduct } from "@/types";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

interface ICartProduct extends IProduct {
    quantity: number;
}

const CartViews = () => {
    const { userData } = useAuth();
    const [cart, setCart] = useState<ICartProduct[]>([]);
    const [totalCart, setTotalCart] = useState<number>(0);
    const router = useRouter();

    useEffect(() => {
        const storedCart: IProduct[] = JSON.parse(localStorage.getItem('cart') || '[]');

        if (storedCart.length) {
            const groupedCart = storedCart.reduce((acc: ICartProduct[], product) => {
                const found = acc.find(item => item.id === product.id);
                if (found) {
                    found.quantity += 1;
                } else {
                    acc.push({ ...product, quantity: 1 });
                }
                return acc;
            }, []);

            const total = groupedCart.reduce((sum, product) => sum + product.price * product.quantity, 0);

            setCart(groupedCart);
            setTotalCart(total);
        }
    }, []);

    const handleCheckout = async () => {
        if (!cart.length) {
            Swal.fire({
                icon: "warning",
                title: "Your cart is empty",
                text: "Please add some products before checking out.",
                confirmButtonColor: "#ec4899"
            });
            return;
        }

        if (userData?.token) {
            const idProducts = cart.flatMap(product => Array(product.quantity).fill(product.id));
            const result = await createOrder(userData.token, idProducts);

            if (!result.success) {
                Swal.fire({
                    icon: "error",
                    title: "Purchase failed",
                    text: result.message,
                    confirmButtonColor: "#ec4899"
                });
                return;
            }

            localStorage.setItem("cart", "[]");
            setCart([]);
            setTotalCart(0);

            await Swal.fire({
                icon: "success",
                title: "Purchase successful!",
                text: result.message,
                confirmButtonColor: "#ec4899"
            });

            router.push('/');
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-8 bg-gradient-to-tr from-pink-50 via-white to-pink-50 rounded-2xl shadow-2xl">
            <h2 className="text-4xl font-extrabold mb-8 text-pink-600 tracking-wide drop-shadow-md">
                Shopping Cart
            </h2>

            <div className="divide-y divide-pink-200">
                {cart.map((product) => (
                    <div
                        key={product.id}
                        className="flex justify-between items-center py-5 px-6 rounded-lg mb-4 bg-white shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="text-left">
                            <p className="font-semibold text-lg text-pink-700">{product.name} <span className="text-pink-500 font-medium">x{product.quantity}</span></p>
                            <p className="text-sm text-pink-400">Unit price: ${product.price.toFixed(2)}</p>
                        </div>

                        <div className="text-right">
                            <p className="font-bold text-xl text-pink-600">${(product.price * product.quantity).toFixed(2)}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-between items-center mt-10 border-t-2 border-pink-300 pt-6">
                <p className="text-2xl font-extrabold text-pink-700">Total:</p>
                <p className="text-2xl font-extrabold text-pink-700">${totalCart.toFixed(2)}</p>
            </div>

            <button
                onClick={handleCheckout}
                className="w-full mt-10 bg-gradient-to-r from-pink-500 to-pink-700 hover:from-pink-600 hover:to-pink-800 text-white py-4 rounded-xl shadow-lg transition-all duration-300 font-bold text-lg tracking-wide"
            >
                Checkout
            </button>
        </div>
    );
}

export default CartViews;

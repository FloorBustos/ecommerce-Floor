'use client'

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { getOrders } from "@/services/orderService";
import { IOrder } from "@/types";

const OrdersViews = () => {
  const { userData } = useAuth();
  const [orders, setOrders] = useState<IOrder[]>([]);

  const handleGetOrders = async () => {
    if (userData?.token) {
      const response = await getOrders(userData.token);
      setOrders(response);
    }
  };

  useEffect(() => {
    handleGetOrders();
  }, [userData]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-pink-50 rounded-lg border-2 border-pink-300 shadow-[0_8px_30px_rgba(255,192,203,0.3)] transition-all duration-300">
      <h2 className="text-3xl font-serif font-semibold mb-8 text-gray-800 tracking-wide">
        My Orders
      </h2>

      {orders.length > 0 ? (
        <div className="space-y-8">
          {orders.map((order: IOrder) => (
            <div
              key={order.id}
              className="border-2 border-pink-300 rounded-md p-6 bg-white shadow-lg hover:shadow-pink-400/50 hover:scale-[1.03] transform transition-transform duration-300"
            >
              <p className="font-medium text-gray-700 mb-2">
                Order Date:{" "}
                <span className="text-gray-500">{new Date(order.date).toLocaleString()}</span>
              </p>
              <p className="flex items-center gap-2 font-medium text-gray-700 mb-4">
                Status:{" "}
                <span className="font-semibold text-green-600 flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {order.status}
                </span>
              </p>

              <div className="space-y-3">
                {order.products.map((product: IOrder['products'][number]) => (
                  <div
                    key={product.id}
                    className="border-2 border-pink-300 rounded-md p-3 bg-white shadow-sm"
                  >
                    <p className="text-gray-800 font-semibold">{product.name}</p>
                  </div>
                ))}
              </div>
              
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-14 text-lg italic">No orders found</p>
      )}
    </div>
  );
};

export default OrdersViews;

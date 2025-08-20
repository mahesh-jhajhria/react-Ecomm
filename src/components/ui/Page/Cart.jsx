import { useCart } from "@/context/CartContext";
import React from "react";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, clearCart } = useCart();

  // Total Price Calculate
  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b py-3 gap-4"
            >
              {/* Product Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-cover rounded-md"
              />

              {/* Product Title */}
              <span className="flex-1">{item.title}</span>

              {/* Price */}
              <span className="w-20 text-right">₹{item.price}</span>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="px-2 py-1 bg-gray-200 rounded-md"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.id)}
                  className="px-2 py-1 bg-gray-200 rounded-md"
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 ml-2"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total Price Section */}
          <div className="flex justify-between items-center mt-6 p-4 border-t font-semibold text-lg">
            <span>Total:</span>
            <span>₹{totalAmount}</span>
          </div>

          {/* Clear Cart */}
          <button
            onClick={clearCart}
            className="bg-red-500 text-white px-4 py-2 rounded-md mt-4"
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;

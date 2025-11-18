import React from 'react'
import { useProducts } from '../Context/ProductsContext';

export default function Cart() {
    const { cart, removeFromCart, clearCart, total, updateQuantity } = useProducts();

    return (
        <div className="p-6">
            <div className='flex flex-row justify-between m-2'>
                <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
                <button
                    onClick={clearCart}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2"
                >
                    Empty cart
                </button>
            </div>

            {cart.length === 0 ? (
                <p className="text-gray-600">No items in cart</p>
            ) : (
                <>
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between items-center bg-white p-4 shadow-lg rounded-xl mb-3"
                        >
                            <img className='h-30' src={item.img} alt={item.img} />
                            <p className="font-semibold">{item.name}</p>
                            <div className="flex items-center gap-4 ">
                                <div className="flex items-center gap-3 bg-gray-800 rounded-lg p-2">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="w-8 h-8 bg-red-600 hover:bg-red-700 rounded flex items-center justify-center transition-all"
                                    >
                                        -
                                    </button>
                                    <span className="text-white font-bold text-lg w-8 text-center">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="w-8 h-8 bg-green-600 hover:bg-green-700 rounded flex items-center justify-center transition-all"
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="text-right">
                                    <p className="text-orange-400 font-bold text-xl">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </p>
                                    <p className="text-gray-500 text-sm">
                                        ${item.price} c/u
                                    </p>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="w-10 h-10  rounded-lg flex items-center justify-center transition-all ml-2"
                                >
                                    <img src="/trash.png" alt="" />
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="flex justify-between text-xl font-bold mt-4">
                        <p>Total:</p>
                        <p>${total}</p>
                    </div>
                </>
            )}
        </div>
    );
}

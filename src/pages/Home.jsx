import React from 'react'
import { useProducts } from '../Context/ProductsContext';
import { productos } from '../Data/cart';

export default function Home() {
    const { addToCart } = useProducts();
    const products = productos;
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6">
            {products.map((p) => (
                <div key={p.id} className="p-6 bg-white shadow-xl rounded-2xl text-center">
                    <img src={p.img} alt={p.img} />
                    <h2 className="text-xl font-bold">{p.name}</h2>
                    <p className="text-red-600 font-semibold">${p.price}</p>
                    <button
                        onClick={() => addToCart(p)}
                        className="mt-3 bg-red-600 text-white w-full py-2 rounded-xl hover:bg-red-700 transition"
                    >
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    )
}

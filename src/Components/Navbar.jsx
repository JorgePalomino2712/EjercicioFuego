import React from 'react'
import { useProducts } from '../Context/ProductsContext';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const { TotalItems } = useProducts();

    return (
        <nav className="bg-red-600 text-white p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">INFERNO SHOP</h1>
            <div className='flex items-center gap-6'>
                <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all">Regresar</Link>

                <Link
                    to="/cart"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all relative"
                >
                    {TotalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-900 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                            {TotalItems}
                        </span>
                    )} <img src="/cart.png" className='h-6' alt="" />
                </Link>
            </div>

        </nav>
    );
}

import React, { useState } from 'react'
import { Link, Links, useNavigate } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import Modal from './Modal';
import Login from './Login';
import Register from './Register';
import { setSearchTerm } from '../redux/productSlice';


const Navbar = () => {
    const [isModelOpen, setIsModalOpen] = useState(false)
    const [isLogin, setIsLogin] = useState(true)
    const [search, setSearch] = useState()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const openSignUp = () => {
        setIsLogin(false)
        setIsModalOpen(true)
    }
    const openLogin = () => {
        setIsLogin(true)
        setIsModalOpen(true)
    }
    const handleSearch = (e) => {
        e.preventDefault()
        dispatch(setSearchTerm(search))
        navigate('/filter-data')
    }
    const products = useSelector(state => state.cart.products)
    return (
        <nav className='bg-white shadow-md st'>
            <div className='contaniner mx-auto px-4 md:px-16 lg:px-24 py-4 flex justify-between items-center'>
                <div className='text-lg font-bold'>
                    <Link to="/" >e-shop</Link>
                </div>

                <div className='relative flex-1 mx-4'>
                    <form onSubmit={handleSearch}>
                        <input type="text" placeholder='Search Product' className='w-full border py-2 px-4' onChange={(e) => setSearch(e.target.value)} />
                        <FaSearch className='absolute top-3 right-3 text-red-500' />
                    </form>
                </div>

                <div className='flex items-center space-x-4'>
                    <Link to="/cart" className='relative'>
                        <FaShoppingCart className='text-lg' />
                        {products.length > 0 && (
                            <span className='absolute top-0 text-xs w-3 left-3 bg-red-600 rounded-full flex justify-center items-ceter text-white'>{
                              products.length
                            } 
                            </span>
                        )}
                    </Link>
                    <button className='hidden md:block' onClick={() => setIsModalOpen(true)} >
                        Login | Register
                    </button>
                    <button className='block md:hidden'>
                        <FaUser />
                    </button>
                </div>
            </div>


            <div className='flex items-center justify-center space-x-10 py-4 text-sm font-bold'>
                <Link to="/" className='hover:underline'>Home</Link>
                <Link to="/shop" className='hover:underline'>Shop</Link>
                <Link to="/contact" className='hover:underline'>Contact</Link>
                <Link to="/about" className='hover:underline'>About</Link>
            </div>
            <Modal isModalOpen={isModelOpen} setIsModalOpen={setIsModalOpen}>
                {isLogin ? <Login openSignUp={openSignUp}/> : <Register openLogin={openLogin}/>}
            </Modal>
        </nav>

    )
}

export default Navbar

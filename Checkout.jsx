import React from 'react'
import { FaAngleUp , FaAngleDown} from 'react-icons/fa';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Checkout = ({setOrder}) => {
    const [BillingToggle, setBillingToggle] = useState(true);
    const [shippingToggle, setShippingToggle] = useState(false);
    const [paymentToggle, setPaymentToggle] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [shippingInfo, setShippingInfo] = useState({
        address: '',
        city: '',
        zip: ''
    })
    const cart = useSelector(state => state.cart)
    const navigate = useNavigate()

    const handleOrder = () => {
        const newOrder = {
            products: cart.products,
            orderNumber: "12344",
            shippingInformation: shippingInfo,
            tottalPrice: cart.totalPrice
        }
        setOrder(newOrder)
        navigate('/order-confirmation')
    }

    return (
        <div className='container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24'>
            <div>
                <h3 className='text-2xl font-semibold mb-4'>CHECKOUT</h3>
                <div className='flex flex-col md:flex-row justify-between space-x-10 mt-8'>
                    <div className='md:w-2/3'>
                      <div className='border p-2 mb-6'>
                        <div className='flex items-center justify-between'
                        onClick={() => setBillingToggle(!BillingToggle)}>
                        
                            <h3 className='text-lg font-semibold mb-2'>Billing Information</h3>
                           {BillingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${BillingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className='block text-gray-700'>Name</label>
                                <input type="text" placeholder='Enter Name' className='w-full px-3 py-2 border' name='name' />
                            </div>
                        </div>
                        <div className={`space-y-4 ${BillingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className='block text-gray-700'>Email</label>
                                <input type="email" placeholder='Enter Email' className='w-full px-3 py-2 border' name='email' />
                            </div>
                        </div>
                        <div className={`space-y-4 ${BillingToggle ? "" : "hidden"}`}>
                            <div>
                                <label htmlFor=''>Phone</label>
                                <input type="text" placeholder='Enter Number' className='w-full px-3 py-2 border' />
                            </div>
                        </div>
                      </div>

                      <div className='border p-2 mb-6'>
                        <div className='flex items-center justify-between'
                        onClick={() => setShippingToggle(!shippingToggle)}>
                        
                            <h3 className='text-lg font-semibold mb-2'>Shipping Information</h3>
                           {shippingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className='block text-gray-700'>Address</label>
                                <input type="text" placeholder='Enter Name' className='w-full px-3 py-2 border' name='address' onChange={(e) => setShippingInfo({...shippingInfo,address: e.target.value})} />
                            </div>
                        </div>
                        <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className='block text-gray-700'>City</label>
                                <input type="text" placeholder='Enter city' className='w-full px-3 py-2 border' name='city' onChange={(e) => setShippingInfo({...shippingInfo,city: e.target.value})} />
                            </div>
                        </div>
                        <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
                            <div>
                                <label htmlFor=''>Zip Code</label>
                                <input type="text" placeholder='Enter zip' className='w-full px-3 py-2 border' name='zip code' onChange={(e) => setShippingInfo({...shippingInfo,zip: e.target.value})} />
                            </div>
                        </div>
                      </div>

                       <div className='border p-2 mb-6'>
                        <div className='flex items-center justify-between'
                        onClick={() => setPaymentToggle(!paymentToggle)}>
                        
                            <h3 className='text-lg font-semibold mb-2'>Payment method</h3>
                           {paymentToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${paymentToggle ? "" : "hidden"}`}>
                            <div className='flex item-center mb-2'>
                                <label className='block text-gray-700'>Cash on delivery</label>
                                <input type="radio" className='w-full px-3 py-2 border'checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} name='payment' />
                            </div>
                        </div>

                        <div className={`space-y-4 ${paymentToggle ? "" : "hidden"}`}>
                            <div className='flex item-center mb-2'>
                                <label className='block text-gray-700 ml-2'>Debit Cardy</label>
                                <input type="radio" className='w-full px-3 py-2 border'checked={paymentMethod === "dc"} onChange={() => setPaymentMethod("dc")} name='payment' />
                            </div>
                        </div>
                        {paymentMethod === 'dc' && (
                            <div className='bg-gray-100 p-4 rounded-lg mb-4'>
                                <h3 className='text-xl font-semibold mb-4'>Debit Card Information</h3>
                                <div className='mb-4'>
                                   <label className='block text-gray-700 font-semibold mb-2'>Card Number</label>
                                   <input type='text' placeholder='Enter Card Number' className='border p-2 w-full rounded' required/>
                                </div>

                                <div className='mb-4'>
                                   <label className='block text-gray-700 font-semibold mb-2'>Card Holder Number</label>
                                   <input type='text' placeholder='Enter card holder name' className='border p-2 w-full rounded' required />
                                </div>    

                                <div>
                                    <div className='block text-gray-700 font-semibold mb-2' >
                                        <label className='block text-gray-700 font-semibold mb-2'>Expire Date</label>
                                        <input type='text' placeholder='Expire Date' className='border p-2 w-full rounded' required />
                                    </div>
                                    <div className='block text-gray-700 font-semibold mb-2'>
                                        <label className='block text-gray-700 font-semibold mb-2'>CVV</label>
                                        <input type='text' placeholder='CVV' className='border p-2 w-full rounded' required/>
                                    </div>
                                </div>
                            </div>
                        )}
                      </div>

                    </div>
                </div>
                <div className='md:w-1/3 bg-white p-6 rounded-lg shadow-md border'>
                   <h3 className='text-lg font-semibold mb-4'>Order Summary</h3>
                   <div className='space-y-4'>
                     {cart.products.map(product => (
                        <div key={product.id} className='flex justify-between'>
                            <div className='flex items-center'>
                                <img src={product.image} alt={product.name} className='w-16 h-16 object-contain rounded'/>
                                <div className='ml-4'>
                                    <h4 className='text-md font-semiold'>{product.name}</h4>
                                    <p className='text-gray-800'>
                                        &{product.price} x {product.quantity}
                                    </p>
                                </div>
                            </div>
                        </div>
                     ))}
                   </div>
                   <div className='mt-4 border-t pt-4'>
                    <div className='flex justify-between pt-4'>
                        <span>Total Price:</span>
                        <span className='font-semibold'>${cart.totalPrice.toFixed(2)}</span>
                    </div>
                   </div>
                   <button className='w-full bg-red-600 text-white py-2 mt-6 hover:bg-red-800' onClick={handleOrder}>Place Order</button>
                </div>
            </div>
        </div>
    );
};

export default Checkout

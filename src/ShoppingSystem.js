import React, { useContext, useState } from 'react'
import { MyContext } from './ContextProvider'
import { Link } from 'react-router-dom'
import axios from 'axios'

function ShoppingSystem() {
    const { products, setProducts, orders, setOrders } = useContext(MyContext)
    const [selectedOption, setSelectedOption] = useState('all')
    const [cart, setCart] = useState([])
    const [shipAddress, setShipAddress] = useState('')
    const [success, setSuccess] = useState(false)
    const getAllCategory = products.map(p => p.category)
    const getSetOfCategory = new Set(getAllCategory)
    const arrayOfCategory = Array.from(getSetOfCategory)

    const calculateRate = (reviews) => {
        let sum = 0
        for (let i = 0; i < reviews.length; i++) {
            sum += reviews[i].rating
        }
        console.log(sum / reviews.length);

        return (reviews.reduce((sum, r) => sum += r.rating, 0) / reviews.length).toFixed(2)
    }

    const filtered = products.filter(p => {
        return p.category == selectedOption || selectedOption == 'all'
    })

    const addToCard = (product) => {
        const checkExistProduct = cart.find(c => c.id == product.id)
        if (!checkExistProduct) {
            setCart([...cart, { id: product.id, name: product.title, price: product.price, quantity: 1 }])
        } else {
            checkExistProduct.quantity++
            setCart(cart.map(c => c.id == product.id ? checkExistProduct : c))
        }
    }

    const submitCart = async () => {
        const newOrder = {
            id: Math.random().toString(16).substring(2, 6),
            orderDate: new Date().toISOString(),
            products: cart,
            shipAddress: shipAddress
        }
        const submitOrder = await axios.post('http://localhost:9999/orders', newOrder)
        setOrders([...orders, submitOrder.data])
        setSuccess(true)
        setCart([])
        setShipAddress('')

    }

    const removeFromCart = (product) => {
        setCart(cart.filter(c => c.id != product.id))
    }
    return (
        <div style={{ margin: '30px' }}>
            <h1 style={{ textAlign: 'center' }}>Shopping System</h1>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <select onChange={(e) => setSelectedOption(e.target.value)} className='form-select' style={{ width: 'fit-content' }}>
                    <option value={'all'}>-- Select all category --</option>
                    {arrayOfCategory.map((item) => (
                        <option value={item}>{item}</option>
                    ))}
                </select>
                <Link to={'/orders'} className='btn btn-success'>Orders History</Link>
            </div>
            <div className='row'>
                <div className='col-8 mt-4'>
                    <table className='table table-bordered table-hover table-striped'>
                        <thead>
                            <tr>
                                <td>Title</td>
                                <td>Category</td>
                                <td>Price</td>
                                <td>Rate</td>
                                <td>Action</td>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((item) => (
                                <tr>
                                    <td>{item.title}</td>
                                    <td>{item.category}</td>
                                    <td>{item.price}</td>
                                    <td>{calculateRate(item.reviews)}</td>
                                    <td><button onClick={() => addToCard(item)} className='btn btn-primary'>Add to cart</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className='col-4 mt-4'>
                    <div style={{ border: '1px solid black', height: '100%' }}>
                        <div style={{ margin: '10px' }}>
                            <h3 style={{ textAlign: 'center' }}>Cart</h3>
                            {cart.length == 0 ?
                                (<div>
                                    <p style={{ fontWeight: 'bold' }}>Your cart is empty!</p>
                                    {success && (<div>
                                        <p style={{ fontWeight: 'bold', fontSize: '30px', color: 'green' }}>Thank you for your order!</p>
                                        <p style={{ fontWeight: 'bold', color: 'green' }}>Your order has been placed successfully.</p>
                                    </div>)}
                                </div>)
                                : (
                                    <div>
                                        <table className='table table-bordered table-hover table-striped'>
                                            <thead>
                                                <tr>
                                                    <th>Id</th>
                                                    <th>Name</th>
                                                    <th>Price</th>
                                                    <th>Quantity</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {cart.map((c) => (
                                                    <tr>
                                                        <td>{c.id}</td>
                                                        <td>{c.name}</td>
                                                        <td>{c.price}</td>
                                                        <td>{c.quantity}</td>
                                                        <td><button onClick={() => removeFromCart(c)} className='btn btn-danger'>Remove</button></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        <div>
                                            <p style={{ fontWeight: 'bold' }}>Ship Adress</p>
                                            <textarea value={shipAddress} onChange={(e) => setShipAddress(e.target.value)} rows={5} style={{ width: '100%' }} />
                                            <div style={{ display: 'flex', justifyContent: 'end' }}>
                                                <button onClick={submitCart} className='btn btn-warning' style={{ fontWeight: 'bold' }}>Place Order</button>
                                            </div>
                                        </div>
                                    </div>
                                )

                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShoppingSystem

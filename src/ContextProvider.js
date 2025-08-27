import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'

export const MyContext = createContext()
function ContextProvider({ children }) {
    const [products, setProducts] = useState([])
    const [orders, setOrders] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const resDataProduct = await axios.get('http://localhost:9999/products')
            setProducts(resDataProduct.data)
            const resDataOrder = await axios.get('http://localhost:9999/orders')
            setOrders(resDataOrder.data)
        }
        fetchData()
    }, [])
    return (
        <MyContext.Provider value={{ products, setProducts, orders, setOrders }}>
            {children}
        </MyContext.Provider>
    )
}

export default ContextProvider

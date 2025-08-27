import React, { useContext } from 'react'
import { MyContext } from './ContextProvider'

function OrdersHistory() {
    const { orders } = useContext(MyContext)
    const calculateTotalPrice = (products) => {
        return (products.reduce((sum, p) => sum += p.price * p.quantity, 0)).toFixed(2)
    }
    const parseUpdateAtToCreateAtFormat = (update_at) => {
        const date = new Date(update_at);
        const day = date.getUTCDate();
        const month = date.getUTCMonth() + 1; // Tháng bắt đầu từ 0, nên cần +1
        const year = date.getUTCFullYear();

        return `${day}/${month}/${year}`;
    };

    return (
        <div className='container'>
            <h1>Order History</h1>
            <table className='table table-bordered table-hover table-striped'>
                <thead>
                    <tr>
                        <td>OrderId</td>
                        <td>OrderDate</td>
                        <td>ShipAdress</td>
                        <td>ProducList</td>
                        <td>TotalPrice($)</td>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((item) => (
                        <tr>
                            <td>{item.id}</td>
                            <td>{parseUpdateAtToCreateAtFormat(item.orderDate)}</td>
                            <td>{item.shipAddress}</td>
                            <td>
                                <table style={{ width: '100%' }}>
                                    <tbody>
                                        {item.products.map((p) => (
                                            <tr>
                                                <td>{p.id}</td>
                                                <td>{p.name}</td>
                                                <td>{p.price}</td>
                                                <td>{p.quantity}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </td>
                            <td>{calculateTotalPrice(item.products)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default OrdersHistory

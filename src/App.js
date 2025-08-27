import { Route, Routes } from "react-router-dom";
import ShoppingSystem from "./ShoppingSystem";
import OrdersHistory from "./OrdersHistory";

function App() {
    return (
        <Routes>
            <Route path="/" element={<ShoppingSystem />} />
            <Route path="/orders" element={<OrdersHistory />} />
        </Routes>
    )
}

export default App;
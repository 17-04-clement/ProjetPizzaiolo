import { BrowserRouter, Routes, Route } from "react-router-dom";
import PizzaHomePage from "../pages/PizzaHomePage.jsx";

function AppRouter() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<PizzaHomePage />} />
                
            </Routes>

        </BrowserRouter>
    )
}

export default AppRouter
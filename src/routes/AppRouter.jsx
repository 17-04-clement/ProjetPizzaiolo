import { BrowserRouter, Routes, Route } from "react-router-dom";
import PizzaHomePage from "../pages/PizzaHomePage.jsx";
import PizzaSearchPage from "../pages/PizzaSearchPage.jsx";
import PizzaDetailPage from "../pages/PizzaDetailPage.jsx";

function AppRouter() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<PizzaHomePage />} />

                <Route path="/pizzas" element={<PizzaSearchPage />} />

                <Route path="/pizzas/:id" element={<PizzaDetailPage />} />
                
            </Routes>

        </BrowserRouter>
    )
}

export default AppRouter
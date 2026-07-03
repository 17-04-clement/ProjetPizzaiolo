import { BrowserRouter, Routes, Route } from "react-router-dom";
import PizzaHomePage from "../pages/PizzaHomePage.jsx";
import PizzaSearchPage from "../pages/PizzaSearchPage.jsx";
import PizzaDetailPage from "../pages/PizzaDetailPage.jsx";
import PizzaSingUpPage from "../pages/PizzaSignUpPage.jsx";
import PizzaLoginPage from "../pages/PizzaLoginPage.jsx";
import PizzaHomePageUser from "../pages/PizzaHomeUserPage.jsx"
import PizzaDetailUserPage from "../pages/PizzaDetailUserPage.jsx";
import PizzaSearchUserPage from "../pages/PizzaSearchUserPage.jsx";
import PizzaDetailUserUpdatePage from "../pages/PizzaDetailUserUpdatePage.jsx";
import PizzaDetailUserUpdatePassword from "../pages/PizzaDetailUserUpdatePassword.jsx";

function AppRouter() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<PizzaHomePage />} />

                <Route path="/pizzas" element={<PizzaSearchPage />} />

                <Route path="/pizzas/:id" element={<PizzaDetailPage />} />

                <Route path="/inscription" element={<PizzaSingUpPage/>} />

                <Route path="/connexion" element={<PizzaLoginPage/>} />

                <Route path="/dashboard" element={<PizzaHomePageUser/>} />

                <Route path="/dashboard/profile" element={<PizzaDetailUserPage/>} />

                <Route path="/dashboard/users" element={<PizzaSearchUserPage/>} />

                <Route path="/dashboard/profile/update" element={<PizzaDetailUserUpdatePage/>} />
                
                <Route path="/dashboard/profile/update-password" element={<PizzaDetailUserUpdatePassword/>} />

            </Routes>

        </BrowserRouter>
    )
}

export default AppRouter
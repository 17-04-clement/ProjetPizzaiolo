import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import PizzaHomePage from '@/pages/pizza/PizzaHomePage.jsx';
import PizzaSearchPage from '@/pages/pizza/PizzaSearchPage.jsx';
import PizzaDetailsPage from '@/pages/pizza/PizzaDetailsPage.jsx';
import PizzaAdminManageSearchPage from '@/pages/pizza/PizzaAdminManageSearchPage.jsx';
import PizzaAdminAddPizzaPage from '@/pages/pizza/PizzaAdminAddPizzaPage.jsx';
import PizzaAdminUpdatePizzaPage from '@/pages/pizza/PizzaAdminUpdatePizzaPage.jsx';
import PizzaUserSearchPage from '@/pages/pizza/PizzaUserSearchPage.jsx';
import PizzaAddCustomPage from '@/pages/pizza/PizzaAddCustomPage.jsx'
import PizzaUpdateCustomPage from '@/pages/pizza/PizzaUpdateCustomPage';

import UserSignUpPage from '@/pages/auth/UserSignUpPage.jsx';
import UserLoginPage from '@/pages/auth/UserLoginPage.jsx';
import UserHomePage from '@/pages/user/UserHomePage.jsx';
import UserDetailsPage from '@/pages/user/UserDetailsPage.jsx';
import UserAdminSearchPage from '@/pages/user/UserAdminSearchPage.jsx';
import UserUpdateInformationsPage from '@/pages/user/UserUpdateInformationsPage.jsx';
import UserUpdatePasswordPage from '@/pages/user/UserUpdatePasswordPage.jsx';
import UserFavoritePizzaPage from '@/pages/user/UserFavoritePizzaPage.jsx';
import UserCreatedPizzaPage from '@/pages/user/UserCreatedPizzaPage.jsx';
import UserCustomPizzasListPage from '@/pages/user/UserCustomPizzasListPage.jsx'

import LoadingOrErrorPage from '@/pages/load-error/LoadingOrErrorPage.jsx';
import NotFoundPage from '@/pages/load-error/NotFoundPage.jsx';

import PizzaioloAboutSite from '@/pages/PizzaioloAboutSite';

import { useAuth } from '@/hooks/useAuth';

function ProtectedRoute({ requireAdmin = false }) {
    
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <LoadingOrErrorPage 
                textHeader={"Chargement..."}
                textP={"Veuillez patientez pendant le chargement de la page..."}
                asPage
            />
        );
    }

    if (!user) {
        return <Navigate to="/connexion" replace />;
    }

    if (requireAdmin && user.role !== 'Admin') {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

function PublicOnlyRoute() {

    const { user, loading } = useAuth();

    if (loading) {
        return (
            <LoadingOrErrorPage 
                textHeader={"Chargement..."}
                textP={"Veuillez patientez pendant le chargement de la page..."}
                asPage
            />
        );
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

function AppRouter() {

    return (
        <Routes>

            <Route path="/" element={<PizzaHomePage />} />

            <Route path="/pizzas" element={<PizzaSearchPage />} />

            <Route path="/pizzas/:id" element={<PizzaDetailsPage />} />

            <Route path="/inscription" element={<UserSignUpPage />} />

            <Route element={<PublicOnlyRoute />}>
                <Route path="/connexion" element={<UserLoginPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<UserHomePage />} />
                <Route path="/dashboard/profile" element={<UserDetailsPage />} />
                <Route path="/dashboard/profile/update" element={<UserUpdateInformationsPage />} />
                <Route path="/dashboard/profile/update-password" element={<UserUpdatePasswordPage />} />
                <Route path="/dashboard/pizzas/favorites" element={<UserFavoritePizzaPage />} />
                <Route path="/dashboard/pizzas/custom" element={<UserCreatedPizzaPage />} />
                <Route path="/dashboard/pizzas/custom/new" element={<PizzaAddCustomPage />}/>
                <Route path="/dashboard/pizzas/custom/:id/edit" element={<PizzaUpdateCustomPage />} />
                <Route path="/dashboard/pizzas" element={<PizzaUserSearchPage />} />
            </Route>

            <Route element={<ProtectedRoute requireAdmin />}>
                <Route path="/dashboard/users" element={<UserAdminSearchPage />} />
                <Route path="/dashboard/pizzas/manage" element={<PizzaAdminManageSearchPage />} />
                <Route path="/dashboard/pizzas/new" element={<PizzaAdminAddPizzaPage />} />
                <Route path="/dashboard/pizzas/:id/edit" element={<PizzaAdminUpdatePizzaPage />} />
                <Route path="/dashboard/users/custom-pizzas" element={<UserCustomPizzasListPage />}/>
            </Route>

            <Route path="/about" element={<PizzaioloAboutSite />} />

            <Route path="*" element={<NotFoundPage />} />

        </Routes>
    );
}

export default AppRouter;

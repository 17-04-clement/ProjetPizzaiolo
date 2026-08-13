import { useState } from 'react';

import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

import NavBarUserHome from '@/components/ui/user/NavBarUserHome';

import ServiceMainUserHome from '@/features/user/ServiceMainUserHome';
import ServiceHeaderUserHome from '@/features/user/ServiceHeaderUserHome';

import { useAuth } from '@/hooks/useAuth';

function UserHomePage() {

    const { 
        user,
        logout,
    } = useAuth();

    const [isOpen, setIsOpen] = useState(false);

    if (!user) {
        return null;
    }

    let welcomeMessage = user.role === "Admin"
                            ? `Bienvenue Admin Pizzaiolo ${user.userName}`
                            : `Bienvenue Pizzaiolo ${user.userName}`           

    return (
        <>
            <Header
                text={welcomeMessage}
                hidden={false}
                >

                <ServiceHeaderUserHome user={user} logout={logout} isOpen={isOpen} setIsOpen={setIsOpen} />

                <NavBarUserHome />

            </Header>

            <main onClick={() => setIsOpen(false)}>

                <ServiceMainUserHome />
                
            </main>

            <Footer />
        </>
    );
}

export default UserHomePage;

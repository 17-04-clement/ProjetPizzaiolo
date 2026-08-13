import { useNavigate } from 'react-router-dom';

import HeaderUserHome from '@/components/ui/user/HeaderUserHome';

function ServiceHeaderUserHome({ user, isOpen, setIsOpen, logout }) {

    const navigate = useNavigate();

    function handleDeconnexion() {
        logout();
        navigate("/");
    }
    
    return (
        <>
            <HeaderUserHome user={user} isOpen={isOpen} setIsOpen={setIsOpen} onClickDelete={handleDeconnexion} />
        </>
    );
}

export default ServiceHeaderUserHome;

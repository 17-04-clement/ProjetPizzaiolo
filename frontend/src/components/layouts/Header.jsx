import { Link } from 'react-router-dom';

function Header({ children, text, titleLink, to, hidden=true, isHomePage=false }) {

    return (
        <header>

            <div className="header-container">

                {hidden &&

                    <Link title={titleLink} className="back-arrow" to={to}>
                        
                        {!isHomePage 
                            ? <span className="arrow"></span>
                            : <span className="about">À propos</span>
                        }

                    </Link>
                }

                <h1 className="page-title">Projet Pizzaiolo - {text}</h1>
                
                {children}

            </div>

        </header>
    );
}

export default Header;

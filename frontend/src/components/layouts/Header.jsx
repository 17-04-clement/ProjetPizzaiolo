import { Link } from 'react-router-dom';

function Header({ children, text, tileLink, to, hidden=true, isHomePage=false }) {

    return (
        <header>

            <div className="headerContainer">

                {hidden &&

                    <Link title={tileLink} className="backToHome" to={to}>
                        
                        {!isHomePage 
                            ? <span className="arrow"></span>
                            : <span className="about">À propos</span>
                        }

                    </Link>
                }

                <h1 className="headerTitle">Projet Pizzaiolo - {text}</h1>
                
                {children}

            </div>

        </header>
    );
}

export default Header;

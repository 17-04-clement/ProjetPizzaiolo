function Header({children, text, style}) {

    return (
        <header>

            <div className={style}>

                {children}

                <h1 className="headerTitle">Projet Pizzaiolo - {text}</h1>

            </div>

        </header>
    );
}

export default Header;

function Header({children, text}) {

    return (
        <header>

            <div className="headerContainer">

                {children}

                <h1 className="headerTitle">Projet Pizzaiolo - {text}</h1>

            </div>

        </header>
    )
}

export default Header
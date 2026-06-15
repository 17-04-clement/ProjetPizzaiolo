import { Link } from "react-router-dom"

import Header from "./Header"
import Footer from "./Footer"

function PizzaLoadingOrError({textHeader, textP}){

    return(
        <> 
            <Header text={textHeader} style={"headerContainer"}>

                <Link title="Retour à l'accueil" className="backToHome" to="/"><span className="arrow"></span></Link>
                
            </Header>

            <main>

                <p className="PLoadingOrError">{textP}</p>
                
            </main>

            <Footer />
        </>
    )
}

export default PizzaLoadingOrError
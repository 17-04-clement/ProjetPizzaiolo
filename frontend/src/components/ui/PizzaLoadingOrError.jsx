import { Link } from 'react-router-dom'

import Header from '../layouts/Header'
import Footer from '../layouts/Footer'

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
    );
}

export default PizzaLoadingOrError;

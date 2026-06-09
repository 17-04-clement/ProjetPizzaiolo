import Header from "./Header"
import Footer from "./Footer"

function PizzaLoadingOrError({textHeader, textP}){

    return(
        <>  
            <Header text={textHeader}/>

            <main>
                <p className="PLoadingOrError">{textP}</p>
            </main>

            <Footer />
        </>
    )
}

export default PizzaLoadingOrError
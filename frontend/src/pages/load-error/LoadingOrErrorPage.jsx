import Header from '@/components/layouts/Header'
import Footer from '@/components/layouts/Footer'

function LoadingOrError({ textHeader, textP, asPage = false }) {

    const context = <main> <p className="text-information">{textP}</p> </main>;

    if(!asPage) {
        return (
            <div className="information-container">

                <p className="text-information">{textP}</p> 

            </div>
        );
    }

    return (
        <> 
            <Header 
                text={textHeader}
                titleLink={"Retour à l'accueil"}
                to={"/"}
            />
            
            {context}

            <Footer />
        </>
    );
}

export default LoadingOrError;

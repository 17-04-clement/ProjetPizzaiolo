import Header from '@/components/layouts/Header'
import Footer from '@/components/layouts/Footer'

function LoadingOrError({ textHeader, textP, asPage = false }) {

    const context = <main> <p className="PLoadingOrError">{textP}</p> </main>;

    if(!asPage) {
        return context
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

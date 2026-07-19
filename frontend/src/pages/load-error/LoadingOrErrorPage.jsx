import Header from '@/components/layouts/Header'
import Footer from '@/components/layouts/Footer'

function LoadingOrError({ textHeader, textP }) {

    return (
        <> 
            <Header 
                text={textHeader}
                style={"headerContainer"}
                titleLink={"Retour à l'accueil"}
                to={"/"}
            />

            <main>

                <p className="PLoadingOrError">{textP}</p>
                
            </main>

            <Footer />
        </>
    );
}

export default LoadingOrError;

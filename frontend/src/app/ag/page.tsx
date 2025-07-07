import css from '@/styles/pages/agPage.module.scss';
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';
import AgSection from '@/components/Ag/AgSection';
import CustomButton from '@/components/Buttons/CustomButton';

export default function AgPage() {
    return (
        <>
            <Header />
            <main className={css.agPage}>
                <div>
                    <h2>On s'était dit quoi déjà ?</h2>
                    <CustomButton
                        textColor="txt-dark-white"
                        background="bg-dark-red"
                        link="/ag/add"
                    >
                        Ajouter un rapport d'AG
                    </CustomButton>
                </div>
                <AgSection />
            </main>
            <Footer />
        </>
    );
}

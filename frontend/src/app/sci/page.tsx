import css from '@/styles/pages/sciPage.module.scss';
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';
import CustomButton from '@/components/Buttons/CustomButton';

export default function SciPage() {
    return (
        <>
            <Header />
            <main className={css.sciPage}>
                <div>
                    <h2>Documents SCI</h2>
                    <CustomButton
                        textColor="txt-dark-white"
                        background="bg-dark-red"
                        link="/posts/add"
                    >
                        Ajouter un document
                    </CustomButton>
                </div>
            </main>
            <Footer />
        </>
    );
}

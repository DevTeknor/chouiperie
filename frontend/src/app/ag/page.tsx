import css from '@/styles/pages/agPage.module.scss';
import AgReport from '@/components/Ag/AgReport';
import CustomButton from '@/components/Buttons/CustomButton';
import AgSection from '@/components/Ag/AgSection';

export default function AgPage() {
    return (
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
    );
}

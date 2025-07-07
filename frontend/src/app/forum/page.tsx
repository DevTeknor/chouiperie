import css from '@/styles/pages/forumPage.module.scss';
import Header from '@/components/Assets/Header';
import Footer from '@/components/Assets/Footer';
import CustomButton from '@/components/Buttons/CustomButton';
import RecentPosts from '@/components/Posts/RecentPosts';

export default function ForumPage() {
    return (
        <>
            <Header />
            <main className={css.forumPage}>
                <div>
                    <h2>Qui dit quoi ?</h2>
                    <CustomButton
                        textColor="txt-dark-white"
                        background="bg-dark-red"
                        link="/posts/add"
                    >
                        Ajouter un post
                    </CustomButton>
                </div>
                <RecentPosts />
            </main>
            <Footer />
        </>
    );
}

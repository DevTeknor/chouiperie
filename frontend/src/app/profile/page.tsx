'use client';

import css from '@/styles/pages/profilePage.module.scss';
import { useAuth } from '@/hooks/useAuth';
import CustomButton from '@/components/Buttons/CustomButton';

export default function ProfilePage() {
    const { user } = useAuth();

    if (user) {
        return (
            <main className={css.profilePage}>
                <h2>Profil</h2>
                <article>
                    <section>
                        <div>
                            <img
                                src="/userTemplate.png"
                                alt="user profile pricture"
                            />
                            <CustomButton background="bg-transparent">
                                Modifier le profil
                            </CustomButton>
                        </div>
                    </section>
                    <section>
                        <div>
                            <p>{user.firstname}</p>
                            <p>{user.lastname}</p>
                        </div>
                        <div>
                            <p>Email</p>
                            <p>{user.email}</p>
                            <CustomButton background="bg-transparent">
                                Modifier l'email
                            </CustomButton>
                        </div>
                        <div>
                            <CustomButton background="bg-transparent">
                                Réinitialiser le mot de passe
                            </CustomButton>
                            <CustomButton background="bg-transparent">
                                Mot de passe oublié
                            </CustomButton>
                        </div>
                    </section>
                </article>
            </main>
        );
    }
    return (
        <main className={css.profilePage}>
                <h2>Profil</h2>
                <p>Erreur lors de la récupération des données du profil</p>
        </main>
    );
}

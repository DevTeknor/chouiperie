'use client';

import css from '@/styles/pages/homePage.module.scss';
import Link from 'next/link';

export default function RootPage() {
    return (
        <main className={css.homePage}>
            
            {/* HER HERO BANNER */}
            <section className={css.heroSection}>
                <img src="/famille-view.jpg" alt="Vue du domaine" className={css.heroImage} />
                
                <div className={css.heroContent}>
                    <h1>Bienvenue sur la <span>Chouiperie</span></h1>
                    <p>Découvrez, partagez et préservez l'histoire de notre domaine familial à travers les générations.</p>
                    <Link href="/gallery" className={css.ctaButton}>
                        Explorer la Galerie
                    </Link>
                </div>

                {/* Weather Widget */}
                <div className={css.weatherWidget}>
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '30px'}}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                     </svg>
                    <div>
                        <div className={css.temperature}>18°C</div>
                        <div className={css.location}>Vandières</div>
                    </div>
                </div>
            </section>

            {/* QUICK ACCESS GRID */}
            <section className={css.quickAccessSection}>
                <div className={css.grid}>
                    <Link href="/gallery" className={css.accessCard}>
                        <div className={css.iconWrapper}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                            </svg>
                        </div>
                        <h3>Galeries</h3>
                        <p>Explorez plus de 50 ans d'archives photos et vidéos du domaine.</p>
                    </Link>

                    <Link href="/forum" className={css.accessCard}>
                        <div className={css.iconWrapper}>
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                            </svg>
                        </div>
                        <h3>Forum</h3>
                        <p>Participez aux discussions, organisez des événements et restez connectés.</p>
                    </Link>

                    <Link href="/documents" className={css.accessCard}>
                        <div className={css.iconWrapper}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                            </svg>
                        </div>
                        <h3>Documents</h3>
                        <p>Consultez les plans, actes notariés et archives administratives.</p>
                    </Link>
                </div>
            </section>

            {/* ESPRIT DU LIEU */}
            <section className={css.spiritSection}>
                <h2>L'Esprit des Lieux</h2>
                <div className={css.divider}></div>
                <br />
                <p>
                    Le Domaine de Vandières est bien plus qu'un simple lieu géographique. C'est un carrefour d'histoires, de souvenirs et de rencontres.
                    Depuis plus d'un siècle, il accueille notre famille et nos amis, témoin silencieux de nos rires et de nos projets.
                </p>
                <p>
                    Ce portail numérique a pour vocation de centraliser nos mémoires et de faciliter l'organisation de nos futures retrouvailles.
                </p>
            </section>

        </main>
    );
}

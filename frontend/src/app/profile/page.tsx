'use client';

import React, { useState } from 'react';
import classNames from 'classnames';
import css from '@/styles/pages/profilePage.module.scss';
import { useAuth } from '@/context/AuthContext';
import CustomButton from '@/components/Buttons/CustomButton';
import SvgCamera from '@/components/Icons/SvgCamera';
import SvgLocation from '@/components/Icons/SvgLocation';
import SvgLogout from '@/components/Icons/SvgLogout';
import SvgSecurity from '@/components/Icons/SvgSecurity';

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState<'info' | 'security' | 'statistics'>('info');
    
    // Default/Mock data for fields not in user object
    const userInfo = {
        firstname: user?.firstname || 'Thomas',
        lastname: user?.lastname || 'Durand',
        email: user?.email || 'thomas.durand@example.com',
        // In a real app, these would come from the DB
        bio: "Designer UI/UX passionné par les interfaces sombres et minimalistes. Créateur d'expériences numériques élégantes.",
        location: "Paris, France",
        username: "@thomas_design",
        
        // Mock Stats
        memberSince: "Janvier 2024",
        totalPosts: 42,
        sharedDocs: 15,
        contributions: "Expert"
    };

    return (
        <main className={css.profilePage}>
            <div className={css.profileCard}>
                
                {/* 2. En-tête du Profil */}
                <header className={css.profileHeader}>
                    <div className={css.banner}>
                        {/* Banner Image is set via CSS background */}
                        <div className={css.bannerOverlay}>
                            <SvgCamera className={css.cameraIcon} />
                            <span>MODIFIER LA BANNIÈRE</span>
                        </div>
                    </div>
                    
                    <div className={css.headerContent}>
                        <div className={css.avatarContainer}>
                            <div className={css.avatarWrapper}>
                                <img src="/userTemplate.png" alt="Avatar" className={css.avatar} />
                            </div>
                            <span className={css.avatarLabel}>PROFESSIONAL HEADSHOT</span>
                        </div>
                        
                        <div className={css.identityBlock}>
                            <h1 className={css.userName}>{userInfo.firstname} {userInfo.lastname}</h1>
                            <span className={css.userHandle}>{userInfo.username}</span>
                        </div>

                        <div className={css.headerActions}>
                            <CustomButton 
                                background="bg-transparent" 
                                border="bd-pink" 
                                textColor="txt-pink"
                                className={css.editProfileBtn}
                            >
                                MODIFIER LE PROFIL
                            </CustomButton>
                        </div>
                    </div>
                </header>

                {/* 3. Navigation par Onglets */}
                <nav className={css.tabsNav}>
                    <button 
                        className={classNames(css.tabBtn, { [css.active]: activeTab === 'info' })}
                        onClick={() => setActiveTab('info')}
                    >
                        INFORMATIONS
                    </button>
                    <button 
                        className={classNames(css.tabBtn, { [css.active]: activeTab === 'security' })}
                        onClick={() => setActiveTab('security')}
                    >
                        SÉCURITÉ
                    </button>
                    <button 
                        className={classNames(css.tabBtn, { [css.active]: activeTab === 'statistics' })}
                        onClick={() => setActiveTab('statistics')}
                    >
                        STATISTIQUES
                    </button>
                    <div className={css.tabsLine}></div>
                </nav>

                {/* 4. Contenu de l'Onglet "INFORMATIONS" */}
                {activeTab === 'info' && (
                    <section className={css.tabContent}>
                        <div className={css.infoGrid}>
                            <div className={css.fieldGroup}>
                                <label>PRÉNOM</label>
                                <div className={css.fieldValue}>{userInfo.firstname}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>NOM</label>
                                <div className={css.fieldValue}>{userInfo.lastname}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>ADRESSE EMAIL</label>
                                <div className={css.fieldValue}>{userInfo.email}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>LOCALISATION</label>
                                <div className={`${css.fieldValue} ${css.locationField}`}>
                                    <SvgLocation className={css.fieldIcon} width={18} height={18} />
                                    {userInfo.location}
                                </div>
                            </div>
                            <div className={classNames(css.fieldGroup, css.fullWidth)}>
                                <label>BIO</label>
                                <div className={classNames(css.fieldValue, css.bioField)}>
                                    {userInfo.bio}
                                </div>
                            </div>
                        </div>

                        <div className={css.bottomActions}>
                            <button className={css.logoutBtn} onClick={() => logout && logout()}>
                                <SvgLogout width={20} height={20} />
                                <span>Déconnexion</span>
                            </button>
                            
                            <div className={css.supportLink}>
                                <span>BESOIN D'AIDE ?</span>
                                <a href="#">Support technique</a>
                            </div>
                            
                            <div className={css.versionInfo}>VER. 2.4.0 STABLE</div>
                        </div>
                    </section>
                )}

                {/* 5. Contenu de l'Onglet "SÉCURITÉ" */}
                {activeTab === 'security' && (
                    <section className={css.tabContent}>
                        <div className={css.securitySection}>
                            <div className={css.securityHeader}>
                                <SvgSecurity className={css.securityIcon} />
                                <h2>Gestion du mot de passe</h2>
                            </div>
                            <p className={css.securityDesc}>
                                Pour des raisons de sécurité, nous recommandons de changer votre mot de passe régulièrement.
                            </p>
                            
                            <div className={css.resetCard}>
                                <div className={css.resetInfo}>
                                    <h3>Réinitialiser mon mot de passe</h3>
                                    <p>Cliquez sur le bouton pour recevoir un lien de réinitialisation sécurisé sur votre adresse email enregistrée.</p>
                                </div>
                                <CustomButton background="bg-pink" textColor="txt-black" className={css.sendLinkBtn}>
                                    ENVOYER LE LIEN
                                </CustomButton>
                            </div>
                        </div>
                    </section>
                )}

                {/* 6. Contenu de l'Onglet "STATISTIQUES" */}
                {activeTab === 'statistics' && (
                    <section className={css.tabContent}>
                        <div className={css.infoGrid}> {/* Reusing infoGrid for layout consistency */}
                            <div className={css.fieldGroup}>
                                <label>MEMBRE DEPUIS</label>
                                <div className={css.fieldValue}>{userInfo.memberSince}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>TOTAL POSTS</label>
                                <div className={css.fieldValue}>{userInfo.totalPosts}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>DOCUMENTS PARTAGÉS</label>
                                <div className={css.fieldValue}>{userInfo.sharedDocs}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>NIVEAU DE CONTRIBUTION</label>
                                <div className={css.fieldValue} style={{ color: '#ff7e5f' }}>{userInfo.contributions}</div>
                            </div>
                        </div>
                    </section>
                )}

            </div>
        </main>
    );
}

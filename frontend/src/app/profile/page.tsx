'use client';

import React, { useState, useEffect, useRef } from 'react';
import classNames from 'classnames';
import css from '@/styles/pages/profilePage.module.scss';
import { useAuth } from '@/context/AuthContext';
import CustomButton from '@/components/Buttons/CustomButton';
import SvgCamera from '@/components/Icons/SvgCamera';
import SvgLocation from '@/components/Icons/SvgLocation';
import SvgLogout from '@/components/Icons/SvgLogout';
import SvgSecurity from '@/components/Icons/SvgSecurity';
import { userApi } from '@/api/user.api';
import ImageCropperModal from '@/components/Modals/ImageCropperModal';

export default function ProfilePage() {
    const { user, logout, refetchUser } = useAuth();
    const [activeTab, setActiveTab] = useState<'info' | 'security' | 'statistics'>('info');
    const [isEditing, setIsEditing] = useState(false);
    
    // User data form state
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        bio: '',
        location: '',
    });

    const bannerInputRef = useRef<HTMLInputElement>(null);
    const avatarInputRef = useRef<HTMLInputElement>(null);
    
    // Cropper State
    const [croppingImage, setCroppingImage] = useState<string | null>(null);
    const [cropType, setCropType] = useState<'avatar' | 'banner'>('avatar');

    // Initialize/Sync form data with user context
    useEffect(() => {
        if (user) {
            setFormData({
                firstname: user.firstname || '',
                lastname: user.lastname || '',
                bio: (user as any).bio || '',
                location: (user as any).location || '',
            });
        }
    }, [user]);

    // Handle text inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Save changes
    const handleSave = async () => {
        if (!user) return;
        try {
            await userApi.updateUser(user.userId, formData);
            await refetchUser();
            setIsEditing(false);
        } catch (error) {
            console.error("Failed to update profile", error);
            alert("Erreur lors de la mise à jour du profil");
        }
    };

    // Handle Media Selection (Open Cropper)
    const handleMediaSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'avatar' | 'banner') => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.addEventListener('load', () => {
                 setCroppingImage(reader.result?.toString() || null);
                 setCropType(type);
                 // Reset input so same file can be selected again if needed
                 e.target.value = '';
            });
            reader.readAsDataURL(file);
        }
    };

    // Handle Crop Complete & Upload
    const handleCropComplete = async (croppedBlob: Blob) => {
        if (!user) return;
        
        try {
            // Convert Blob to File
            const file = new File([croppedBlob], `cropped-${Date.now()}.webp`, { type: 'image/webp' });
            
            await userApi.uploadUserMedia(user.userId, file, cropType);
            await refetchUser();
            setCroppingImage(null); // Close modal
        } catch (error) {
            console.error(`Failed to upload ${cropType}`, error);
            alert("Erreur lors de l'upload");
        }
    };

    const handleCancelCrop = () => {
        setCroppingImage(null);
    };

    // Mock stats (keep rigid for now as per previous step)
    const stats = {
        memberSince: "Janvier 2024",
        totalPosts: 42,
        sharedDocs: 15,
        contributions: "Expert"
    };

    // Helper to render field
    const renderField = (label: string, name: keyof typeof formData, value: string, icon?: React.ReactNode, isTextArea = false) => (
        <div className={classNames(css.fieldGroup, { [css.fullWidth]: isTextArea })}>
            <label>{label}</label>
            {isEditing ? (
                isTextArea ? (
                     <textarea 
                        name={name}
                        value={formData[name]}
                        onChange={handleChange}
                        className={css.fieldInput}
                        rows={4}
                     />
                ) : (
                    <div className={css.inputWrapper}>
                         {icon && <span className={css.inputIcon}>{icon}</span>}
                         <input 
                            type="text"
                            name={name}
                            value={formData[name]}
                            onChange={handleChange}
                            className={css.fieldInput}
                         />
                    </div>
                )
            ) : (
                <div className={classNames(css.fieldValue, { [css.locationField]: !!icon, [css.bioField]: isTextArea })}>
                    {icon}
                    {value || <span className={css.emptyPlaceholder}>Non renseigné</span>}
                </div>
            )}
        </div>
    );

    const bannerUrl = (user as any)?.banner_url ? `/${(user as any).banner_url}` : null; // Ensure full path if needed
    const bannerStyle = bannerUrl ? { backgroundImage: `url(${bannerUrl})` } : {};
    
    const avatarUrl = (user as any)?.avatar_url ? `/${(user as any).avatar_url}` : "/userTemplate.png";

    return (
        <main className={css.profilePage}>
            {/* Cropper Modal */}
            {croppingImage && (
                <ImageCropperModal
                    imageSrc={croppingImage}
                    cropShape={cropType === 'avatar' ? 'round' : 'rect'}
                    aspectRatio={cropType === 'avatar' ? 1 : 5} // 5:1 matches max-width 1000px / height 200px
                    onCancel={handleCancelCrop}
                    onCropComplete={handleCropComplete}
                />
            )}

            {/* Hidden File Inputs */}
            <input 
                type="file" 
                ref={bannerInputRef} 
                hidden 
                accept="image/*"
                onChange={(e) => handleMediaSelect(e, 'banner')}
            />
             <input 
                type="file" 
                ref={avatarInputRef} 
                hidden 
                accept="image/*"
                onChange={(e) => handleMediaSelect(e, 'avatar')}
            />

            <div className={css.profileCard}>
                
                {/* 2. En-tête du Profil */}
                <header className={css.profileHeader}>
                    <div className={css.bannerContainer} onClick={() => bannerInputRef.current?.click()}>
                        {bannerUrl && <img src={bannerUrl} alt="Bannière de profil" className={css.bannerImage} />}
                        <div className={css.bannerOverlay}>
                            <SvgCamera className={css.cameraIcon} />
                            <span>MODIFIER LA BANNIÈRE</span>
                        </div>
                    </div>
                    
                    <div className={css.headerContent}>
                        <div className={css.avatarContainer} onClick={() => avatarInputRef.current?.click()}>
                            <div className={classNames(css.avatarWrapper, css.clickable)}>
                                <img src={avatarUrl} alt="Avatar" className={css.avatar} />
                                <div className={css.avatarOverlay}>
                                    <SvgCamera width={24} />
                                </div>
                            </div>
                        </div>
                        
                        <div className={css.identityBlock}>
                            {isEditing ? (
                                <div className={css.editNameBlock}>
                                    <input 
                                        name="firstname" 
                                        value={formData.firstname} 
                                        onChange={handleChange}
                                        placeholder="Prénom"
                                        className={css.headerInput}
                                    />
                                    <input 
                                        name="lastname" 
                                        value={formData.lastname} 
                                        onChange={handleChange}
                                        placeholder="Nom"
                                        className={css.headerInput}
                                    />
                                </div>
                            ) : (
                                <h1 className={css.userName}>{user?.firstname} {user?.lastname}</h1>
                            )}
                            

                        </div>

                        <div className={css.headerActions}>
                            {isEditing ? (
                                <div className={css.editActions}>
                                    <CustomButton 
                                        background="bg-pink" 
                                        textColor="txt-black"
                                        onClick={handleSave}
                                    >
                                        ENREGISTRER
                                    </CustomButton>
                                    <CustomButton 
                                        background="bg-transparent" 
                                        border="bd-white"
                                        textColor="txt-white"
                                        onClick={() => setIsEditing(false)}
                                    >
                                        ANNULER
                                    </CustomButton>
                                </div>
                            ) : (
                                <CustomButton 
                                    background="bg-transparent" 
                                    border="bd-pink" 
                                    textColor="txt-pink"
                                    className={css.editProfileBtn}
                                    onClick={() => setIsEditing(true)}
                                >
                                    MODIFIER LE PROFIL
                                </CustomButton>
                            )}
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
                            {/* Read Only Email */}
                            <div className={css.fieldGroup}>
                                <label>ADRESSE EMAIL</label>
                                <div className={css.fieldValue}>{user?.email}</div>
                            </div>
                            
                            {renderField("LOCALISATION", "location", formData.location, <SvgLocation className={css.fieldIcon} width={18} height={18} />)}
                            
                            {renderField("BIO", "bio", formData.bio, null, true)}
                        </div>

                        {!isEditing && (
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
                        )}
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
                                <div className={css.fieldValue}>{stats.memberSince}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>TOTAL POSTS</label>
                                <div className={css.fieldValue}>{stats.totalPosts}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>DOCUMENTS PARTAGÉS</label>
                                <div className={css.fieldValue}>{stats.sharedDocs}</div>
                            </div>
                            <div className={css.fieldGroup}>
                                <label>NIVEAU DE CONTRIBUTION</label>
                                <div className={css.fieldValue} style={{ color: '#ff7e5f' }}>{stats.contributions}</div>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}

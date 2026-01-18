'use client';

import React from 'react';
import css from '@/styles/components/posts/createPostCard.module.scss';
import SvgPencil from '../Icons/SvgPencil';
import SvgImage from '../Icons/SvgImage';
import SvgCalendar from '../Icons/SvgCalendar';

export default function CreatePostCard() {
    return (
        <div className={css.createPostCard}>
            <div className={css.topSection}>
                <div className={css.avatar}>
                    <SvgPencil />
                </div>
                <div className={css.inputArea}>
                    <textarea 
                        placeholder="Une annonce ou une question pour le Domaine ?"
                        rows={1}
                    />
                </div>
            </div>
            
            <div className={css.divider}></div>

            <div className={css.bottomSection}>
                <div className={css.icons}>
                    <button type="button" aria-label="Ajouter une image">
                        <SvgImage />
                    </button>
                    <button type="button" aria-label="Ajouter un événement">
                        <SvgCalendar />
                    </button>
                </div>
                <button className={css.publishBtn}>
                    Publier
                </button>
            </div>
        </div>
    );
}

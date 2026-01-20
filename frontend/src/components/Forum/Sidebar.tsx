import React, { useEffect, useState } from 'react';
import css from '@/styles/components/forum/sidebar.module.scss';
import SvgSearch from '../Icons/SvgSearch';
import { useForum } from '@/context/ForumContext';

const Sidebar = () => {
    const { stats } = useForum();

    return (
        <aside className={css.sidebar}>
            {/* Search Widget */}
            <div className={css.widget}>
                <div className={css.searchWrapper}>
                    <input type="text" placeholder="Rechercher..." />
                    <div className={css.searchIcon}>
                        <SvgSearch />
                    </div>
                </div>
            </div>

            {/* Popular Tags Widget */}
            <div className={css.widget}>
                <h3 className={css.title}>Sujets Populaires</h3>
                <div className={css.content}>
                    <div className={css.tagList}>
                        <span className={css.tag}>#Nature</span>
                        <span className={css.tag}>#Événements</span>
                        <span className={css.tag}>#Question</span>
                        <span className={css.tag}>#Jardinage</span>
                        <span className={css.tag}>#Histoire</span>
                        <span className={css.tag}>#Photos</span>
                    </div>
                </div>
            </div>

            {/* Community Stats Widget */}
            <div className={css.widget}>
                <h3 className={css.title}>Communauté</h3>
                <div className={css.content}>
                    <div className={css.statItem}>
                        <span>Membres</span>
                        <span>{stats ? stats.members.toLocaleString() : '-'}</span>
                    </div>
                    <div className={css.statItem}>
                        <span>Sujets</span>
                        <span>{stats ? stats.topics.toLocaleString() : '-'}</span>
                    </div>
                    <div className={css.statItem}>
                        <span>Messages</span>
                        <span>{stats ? stats.messages.toLocaleString() : '-'}</span>
                    </div>
                    <div className={css.statItem}>
                        <span>Réactions</span>
                        <span>{stats ? stats.reactions.toLocaleString() : '-'}</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

import css from '@/styles/components/gallery/galleryFilters.module.scss';
import React from 'react';
import CustomSelect from '@/components/Form/CustomSelect';

interface Filters {
    search: string;
    year: string;
    month: string;
}

interface Props {
    filters: Filters;
    onChange: (newFilters: Filters) => void;
}

export default function GalleryFilters({ filters, onChange }: Props) {
    const handleChange = (
        field: keyof Filters,
        value: string
    ) => {
        onChange({ ...filters, [field]: value });
    };

    // Préparation des options pour CustomSelect
    const yearOptions = [
        { value: '', label: 'Toutes' },
        ...Array.from({ length: 6 }).map((_, idx) => {
            const y = new Date().getFullYear() - idx;
            return { value: y, label: String(y) };
        })
    ];

    const monthOptions = [
        { value: '', label: 'Tous' },
        ...Array.from({ length: 12 }).map((_, idx) => {
            const m = idx + 1;
            const monthName = new Date(0, idx).toLocaleString('fr-FR', { month: 'long' });
            return { 
                value: m, 
                label: monthName.charAt(0).toUpperCase() + monthName.slice(1) 
            };
        })
    ];

    return (
        <form className={css.filterBar} onSubmit={(e) => e.preventDefault()}>
            <div className={css.searchGroup}>
                <label>Rechercher des images</label>
                <input
                    type="text"
                    placeholder="Descriptions, noms, tags..."
                    value={filters.search}
                    onChange={(e) => handleChange('search', e.target.value)}
                />
            </div>

            <div className={css.selectGroup}>
                <label>Année</label>
                <CustomSelect
                    value={filters.year}
                    options={yearOptions}
                    onChange={(val) => handleChange('year', val)}
                />
            </div>

            <div className={css.selectGroup}>
                <label>Mois</label>
                <CustomSelect
                    value={filters.month}
                    options={monthOptions}
                    onChange={(val) => handleChange('month', val)}
                />
            </div>
        </form>
    );
}

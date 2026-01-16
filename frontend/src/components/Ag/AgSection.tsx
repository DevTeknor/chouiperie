'use client';

import css from '@/styles/components/posts/recentPosts.module.scss';
import { useEffect, useState } from 'react';
import AgReport from '@/components/Ag/AgReport';
import { agApi, AgReportWithUser } from '@/api/ag.api';

export default function AgSection() {
    const [reports, setReports] = useState<AgReportWithUser[]>([]);

    useEffect(() => {
        async function loadAgReports() {
            try {
                const data = await agApi.getAllAg();
                setReports(data);
            } catch (err) {
                console.error('Impossible de charger les rapports :', err);
                setReports([]);
            }
        }
        loadAgReports();
    }, []);

    if (reports.length === 0) {
        return <p>Aucun rapport d'AG disponible pour le moment.</p>;
    }

    return (
        <article className={css.agSection}>
            {reports.map((report) => (
                <AgReport
                    key={report.report_id}
                    name={report.name}
                    date={new Date(report.uploaded_at).toLocaleDateString()}
                    user={report.firstname}
                />
            ))}
        </article>
    );
}

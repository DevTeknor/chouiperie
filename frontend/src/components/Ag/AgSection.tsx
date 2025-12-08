'use client';

import css from '@/styles/components/posts/recentPosts.module.scss';
import { useEffect, useState } from 'react';
import AgReport from '@/components/Ag/AgReport';
import { apiUrl } from '@/lib/api';

interface AgReportData {
    report_id: number;
    name: string;
    file_url: string;
    uploaded_at: string;
    firstname: string;
}

export default function AgSection() {
    const [reports, setReports] = useState<AgReportData[]>([]);

    useEffect(() => {
        async function loadAgReports() {
            try {
                const res = await fetch(apiUrl('/api/ag/all'), {
                    method: 'GET',
                    credentials: 'include',
                });
                if (!res.ok) {
                    throw new Error(`status: ${res.status}`);
                }
                const data: AgReportData[] = await res.json();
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

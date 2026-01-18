import css from '@/styles/components/ag/agReport.module.scss';
import Image from 'next/image';
import SvgUpload from '@/components/Icons/SvgUpload';
import SvgDownload from '@/components/Icons/SvgDownload';

interface AgReportProps {
    name: string;
    date: string;
    user: string;
}

export default function AgReport({ name, date, user }: AgReportProps) {
    return (
        <section className={css.agReport}>
            <div>
                <Image
                    src="/pdfFile.svg"
                    alt="pdf file icon"
                    width={32}
                    height={32}
                />
                <p>{name}</p>
            </div>
            <p>Déposé par {user}</p>
            <p>le {date}</p>
            <div>
                <SvgUpload onClick={() => alert('En cours de dév')} />
                <SvgDownload onClick={() => alert('En cours de dév')} />
            </div>
        </section>
    );
}

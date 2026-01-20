import homeCss from '@/styles/pages/homePage.module.scss';

export default function RootPage() {
    return (
        <main className={homeCss.homePage}>
            <img src="/famille-view.jpg" alt="photo de famille" />
            <h2>Bienvenue sur la Chouiperie</h2>
        </main>
    );
}

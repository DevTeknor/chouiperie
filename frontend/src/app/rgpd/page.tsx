import Footer from '@/components/Assets/Footer';
import Header from '@/components/Assets/Header';
import css from '@/styles/pages/rgpdPage.module.scss';

export default function RgpdPage() {
    return (
        <>
            <Header />
            <main className={css.rgpdPage}>
                <h2>Politique de confidentialité</h2>
                <p>
                    Cette politique de confidentialité décrit comment nous
                    collectons, utilisons et protégeons vos données personnelles
                    sur la plateforme Chouiperie. En utilisant notre service,
                    vous acceptez les termes de cette politique.
                </p>
                <p>
                    Nous nous engageons à respecter la vie privée de nos
                    utilisateurs et à protéger leurs données personnelles
                    conformément au Règlement Général sur la Protection des
                    Données (RGPD) et à la loi Informatique et Libertés. Cette
                    politique s&apos;applique à toutes les données collectées
                    via notre site web et nos applications.
                </p>

                <p>
                    Cette politique de confidentialité est mise à jour
                    régulièrement. La dernière version est toujours disponible
                    sur cette page.
                </p>
                <h3>1. Responsable du traitement</h3>
                <p>
                    Éditeur : Gaël Chouipe--Bréus
                    <br />
                    Adresse : 48-50 rue Chéret, 94000 Créteil
                    <br />
                    E-mail : gaelchouipebreus@gmail.com
                </p>
                <h3>2. Données collectées</h3>
                <p>Nous collectons les données suivantes :</p>
                <ul>
                    <li>
                        Données d&apos;inscription et d&apos;authentification :
                        prénom, nom, e-mail, mot de passe (haché)
                    </li>
                    <li>
                        Contenus publiés : images (URL et description), titres
                        et contenus de posts, commentaires
                    </li>
                    <li>
                        Métadonnées techniques : dates de publication, adresse
                        IP (pour sécurité)
                    </li>
                </ul>
                <h3>3. Finalités du traitement</h3>
                <p>Vos données sont utilisées pour :</p>
                <ul>
                    <li>Authentification et gestion de la session</li>
                    <li>
                        Affichage, modification et suppression des contenus
                        publiés
                    </li>
                    <li>
                        Sécurité : prévention des accès non autorisés et
                        détection des abus
                    </li>
                </ul>
                <h3>4. Base légale</h3>
                <p>Le traitement de vos données repose sur :</p>
                <ul>
                    <li>
                        Consentement : lors de l&apos;inscription, vous acceptez
                        que vos données soient traitées pour les finalités
                        ci-dessus
                    </li>
                    <li>
                        Exécution du contrat : fourniture et maintenance des
                        services de la plateforme
                    </li>
                </ul>
                <h3>5. Durée de conservation</h3>
                <p>Nous conservons vos données pour les durées suivantes :</p>
                <ul>
                    <li>
                        Données de compte : tant que le compte existe ou
                        jusqu&apos;à demande de suppression
                    </li>
                    <li>
                        Contenus publiés : tant que l&apos;utilisateur ne les
                        supprime pas
                    </li>
                    <li>
                        Logs techniques : conservés 30 jours puis anonymisés ou
                        supprimés
                    </li>
                </ul>
                <h3>6. Cookies</h3>
                <p>
                    Nous n&apos;utilisons que des cookies strictement
                    nécessaires :
                </p>
                <ul>
                    <li>
                        Cookies de session et d&apos;authentification : pas de
                        bannière ni de consentement supplémentaire
                    </li>
                    <li>
                        Aucun cookie tiers (analytics, publicité) n&apos;est
                        déposé
                    </li>
                </ul>
                <h3>7. Sécurité</h3>
                <p>
                    Nous mettons en œuvre des mesures de sécurité pour protéger
                    vos données :
                </p>
                <ul>
                    <li>Chiffrement des mots de passe (bcrypt)</li>
                    <li>HTTPS obligatoire sur toute l&apos;application</li>
                    <li>Droits d&apos;accès limités au minimum</li>
                </ul>
                <h3>8. Droits des personnes</h3>
                <p>Conformément au RGPD, vous disposez des droits suivants :</p>
                <ul>
                    <li>
                        Droit d&apos;accès : obtenir une copie de vos données
                    </li>
                    <li>
                        Droit de rectification : corriger vos données inexactes
                    </li>
                    <li>
                        Droit à l&apos;effacement : suppression totale de vos
                        données
                    </li>
                    <li>
                        Droit à la portabilité : récupérer vos données dans un
                        format structuré
                    </li>
                    <li>
                        Droit d&apos;opposition : retirer votre consentement
                    </li>
                    <li>
                        Droit de définir des directives post-mortem (si
                        applicable)
                    </li>
                </ul>
                <p>
                    Pour exercer vos droits, veuillez nous contacter à
                    l&apos;adresse suivante : gaelchouipebreus@gmail.com
                </p>

                <h2>Mentions légales</h2>
                <p>
                    Conformément à la loi n° 2004-575 du 21 juin 2004 pour la
                    confiance dans l&apos;économie numérique, nous vous
                    informons des éléments suivants :
                </p>
                <h3>1. Éditeur du site</h3>
                <p>
                    Éditeur : Gaël Chouipe--Bréus
                    <br />
                    Adresse : 48-50 rue Chéret, 94000 Créteil
                    <br />
                    E-mail : gaelchouipebreus@gmail.com
                </p>
                <h3>2. Responsable de la publication</h3>
                <p>
                    Éditeur : Gaël Chouipe--Bréus
                    <br />
                    Adresse : 48-50 rue Chéret, 94000 Créteil
                    <br />
                    E-mail : gaelchouipebreus@gmail.com
                </p>
                <h3>3. Hébergeur</h3>
                <p>
                    Hébergeur : OVHcloud
                    <br />
                    Adresse : 2 rue Kellermann, 59100 Roubaix
                    <br />
                    Téléphone : +33 9 72 10 10 07
                </p>
                <h3>4. Accès et usage</h3>
                <p>
                    Le site est accessible uniquement aux membres autorisés
                    (famille, amis) :
                </p>
                <ul>
                    <li>Inscription et authentification requises</li>
                    <li>
                        Tous les contenus publiés restent la propriété exclusive
                        de leurs auteurs
                    </li>
                </ul>
                <h3>5. Propriété intellectuelle</h3>
                <p>
                    Les droits d&apos;auteur et droits voisins sont réservés.
                    Toute reproduction est interdite sans autorisation expresse
                    de l&apos;éditeur.
                </p>
                <h3>6. Protection des données</h3>
                <p>
                    Les données personnelles sont traitées conformément à la
                    Politique de confidentialité disponible dans la section
                    supérieure.
                </p>
            </main>
            <Footer />
        </>
    );
}

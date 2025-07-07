import css from '@/styles/components/posts/post.module.scss';
import Link from "next/link";

interface PostProps {
    title: string;
    content: string;
    date: string;
    user: string;
}

export default function Post({ title, content, date, user }: PostProps) {
    return (
        <section className={css.event}>
            <div>
                <h3>{title}</h3>
                <p>{content}</p>
                <Link href="/">Voir plus</Link>
                <span>Publié par {user} le {date}</span>
                {/* <h3>Lorem Ipsum</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur</p>
                <Link href="/">Voir plus</Link>
                <span>Publié par Gaël le 20/06/2025</span> */}
            </div>
            <img src="/vandieres.jpg" alt="image event" />
        </section>
    );
}
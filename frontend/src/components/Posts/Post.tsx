import css from '@/styles/components/posts/post.module.scss';

interface PostProps {
    title: string;
    content: string;
    date: string;
    user: string;
}

export default function Post({ title, content, date, user }: PostProps) {
    return (
        <section className={css.post}>
            <div>
                <h3>{title}</h3>
                <p>{content}</p>
                <strong>Voir plus</strong>
                <span>
                    Publié par {user} le {date}
                </span>
            </div>
            <img src="/vandieres.jpg" alt="image event" />
        </section>
    );
}

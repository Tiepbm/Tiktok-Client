import Image from "next/image";
import Link from "next/link";
import PopupAd from "../../../components/PopupAd";
import { API_URL, type Article } from "../../../lib/api";

interface Props {
    params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

async function getArticle(slug: string): Promise<Article> {
    const res = await fetch(`${API_URL}/api/Articles/${slug}`, {
        cache: "no-store",
    });
    return res.json();
}

async function getLatest(): Promise<Article[]> {
    const res = await fetch(`${API_URL}/api/Articles?limit=6`, {
        cache: "no-store",
    });
    return res.json();
}

export default async function ArticlePage({ params }: Props) {
    const { slug } = await params;
    const article = await getArticle(slug);
    const latest = await getLatest();

    const dateStr = new Date(article.createdAt).toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });

    return (
        <div className="min-h-screen bg-[#f5f6f8]">
            <PopupAd link="https://vt.tiktok.com/ZSHwAbsGdPfPc-S6wpB/"   storageKey={`popup-article-${article.slug}`}
            />

            <main className="max-w-4xl mx-auto px-4 py-10 relative">
                {/* Breadcrumb */}
                {/*<nav className="mb-6 text-sm text-slate-500">*/}
                {/*    <Link href="/" className="hover:text-slate-700">Trang chủ</Link>*/}
                {/*    <span className="mx-2">/</span>*/}
                {/*    <Link href="/news" className="hover:text-slate-700">Tin tức</Link>*/}
                {/*    <span className="mx-2">/</span>*/}
                {/*    <span className="font-medium text-slate-700">{article.title}</span>*/}
                {/*</nav>*/}

                {/* Article container */}
                <article className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <header className="px-6 md:px-10 pt-8 pb-4">
                        <p className="uppercase text-xs tracking-widest text-slate-500 mb-2">
                            CE7 News
                        </p>

                        <h1 className="text-3xl font-bold text-slate-900 leading-snug mb-4">
                            {article.title}
                        </h1>

                        <div className="flex items-center gap-3 text-sm text-slate-500">
              <span className="bg-slate-100 px-3 py-1 rounded-full text-xs">
                {dateStr}
              </span>
                        </div>
                    </header>

                    {/*{article.coverImageUrl && (*/}
                    {/*    <div className="relative w-full h-[260px] md:h-[360px]">*/}
                    {/*        <Image*/}
                    {/*            src={article.coverImageUrl}*/}
                    {/*            alt={article.title}*/}
                    {/*            fill*/}
                    {/*            className="object-cover"*/}
                    {/*        />*/}
                    {/*    </div>*/}
                    {/*)}*/}

                    {/* Body */}
                    <div className="px-6 md:px-10 py-8">
                        <div
                            className="
                prose max-w-none prose-slate prose-lg
                prose-h2:text-2xl prose-h2:font-semibold
                prose-img:rounded-xl prose-img:shadow
                prose-p:leading-relaxed
              "
                            dangerouslySetInnerHTML={{ __html: article.html }}
                        />
                    </div>
                </article>

                {/* Related articles */}
                <div className="mt-12">
                    <h2 className="text-xl font-bold mb-4 text-slate-800">
                        Bài viết khác
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {latest
                            .filter((a) => a.slug !== slug)
                            .slice(0, 4)
                            .map((post) => (
                                <Link
                                    key={post.id}
                                    href={`/news/${post.slug}`}
                                    className="bg-white border border-slate-200 p-4 rounded-xl hover:shadow-md transition"
                                >
                                    <h3 className="font-semibold text-slate-800 leading-snug mb-2 line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-sm text-slate-500">{new Date(post.createdAt).toLocaleDateString("vi-VN")}</p>
                                </Link>
                            ))}
                    </div>
                </div>
            </main>
        </div>
    );
}

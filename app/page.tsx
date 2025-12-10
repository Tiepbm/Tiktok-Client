import Link from "next/link";
import { API_URL, type Article } from "../lib/api";

async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${API_URL}/api/articles`, { cache: "no-store" });
  return res.json();
}

export default async function Home() {
  const articles = await getArticles();

  return (
      <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-3xl font-bold mb-6">Tin tức mới nhất</h1>

          <div className="grid gap-6">
              {articles.map(a => (
                  <Link
                      href={`/news/${a.slug}`}
                      key={a.id}
                      className="group block p-5 rounded-xl border bg-white shadow-sm hover:shadow-md transition-all"
                  >
                      <h2 className="text-2xl font-semibold group-hover:text-blue-600 transition-colors">
                          {a.title}
                      </h2>

                      <p className="text-gray-500 text-sm mt-1">
                          {new Date(a.createdAt).toLocaleDateString("vi-VN")}
                      </p>

                      <p className="text-gray-700 mt-3 line-clamp-2">
                          {a.html.replace(/<[^>]+>/g, "").slice(0, 120)}...
                      </p>
                  </Link>
              ))}
          </div>
      </div>
  );
}

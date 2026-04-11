import { useState, useMemo } from "react";
import data from "../data/adasa-data.json";
import BlogCardGrid from "../components/BlogCardGrid";
import BlogCardList from "../components/BlogCardList";

const POSTS_PER_PAGE = 6;
const categories = [
  "الكل",
  "إضاءة",
  "بورتريه",
  "مناظر طبيعية",
  "تقنيات",
  "معدات",
];

export default function Blogs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  const filteredPosts = useMemo(() => {
    return data.posts.filter((post) => {
      const matchSearch = post.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory = category === "الكل" || post.category === category;

      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = filteredPosts.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE,
  );

  function handleCategory(cat) {
    setCategory(cat);
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <section className="relative py-30 text-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            استكشف <span className="gradient-text">مقالاتنا</span>
          </h1>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            اكتشف الدروس والرؤى وأفضل الممارسات في التصوير الفوتوغرافي
          </p>
        </div>
      </section>

      <div className="sticky top-16 z-40 bg-[#0a0a0a]/90 backdrop-blur border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row gap-4 justify-between">
          <input
            type="text"
            placeholder="ابحث في المقالات..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-dark  px-5 py-3 w-full md:w-80"
          />

          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm transition-all
                  ${
                    category === cat
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                      : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/40"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex bg-[#161616] border border-[#262626] rounded-xl p-1">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg ${
                view === "grid"
                  ? "bg-orange-500 text-white"
                  : "text-neutral-400"
              }`}
              title="عرض شبكي"
            >
              <i className="fa-solid fa-table-cells-large"></i>{" "}
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-lg ${
                view === "list"
                  ? "bg-orange-500 text-white"
                  : "text-neutral-400"
              }`}
              title="عرض قائمة"
            >
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-neutral-400 mb-6">
          عرض{" "}
          <span className="text-white font-bold">{filteredPosts.length}</span>{" "}
          مقالات
        </p>

        {paginatedPosts.length === 0 ? (
          <p className="text-center text-neutral-500 py-20">
            لا توجد مقالات مطابقة 🔍
          </p>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                : "flex flex-col gap-6"
            }
          >
            {paginatedPosts.map((post) =>
              view === "grid" ? (
                <BlogCardGrid key={post.id} post={post} />
              ) : (
                <BlogCardList key={post.id} post={post} />
              ),
            )}
          </div>
        )}

        {totalPages > 1 && (
          <>
            <div className="flex justify-center gap-2 mt-12">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`min-w-[44px] h-11 rounded-xl text-sm transition-all
                    ${
                      page === i + 1
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                        : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/40"
                    }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <p className="text-center text-neutral-500 mt-4 text-sm">
              صفحة {page} من {totalPages}
            </p>
          </>
        )}
      </section>
    </div>
  );
}

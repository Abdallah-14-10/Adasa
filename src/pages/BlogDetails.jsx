import { useParams, Link } from "react-router-dom";
import data from "../data/adasa-data.json";
import RelatedPosts from "./../components/RelatedPosts";

export default function BlogDetails() {
  const { slug } = useParams();

  const post = data.posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white">
        المقال غير موجود
      </div>
    );
  }

  return (
    <article className="bg-[#0a0a0a] min-h-screen">
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/30 to-transparent" />

        <div className="absolute top-8 right-8 left-8">
          <nav className="inline-flex items-center gap-2 px-4 py-2 bg-black/30 backdrop-blur-md rounded-full text-sm border border-white/10">
            <Link to="/" className="text-white/70 hover:text-white">
              <i className="fa-solid fa-home"></i>
            </Link>
            <i className="fa-solid fa-chevron-left text-white/30 text-xs"></i>
            <Link to="/blogs" className="text-white/70 hover:text-white">
              المدونة
            </Link>
            <i className="fa-solid fa-chevron-left text-white/30 text-xs"></i>
            <span className="text-orange-400 font-medium">{post.category}</span>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="px-4 py-2 bg-orange-500 text-white text-sm font-bold rounded-full">
                {post.category}
              </span>

              <div className="flex items-center gap-4 text-white/70 text-sm">
                <span className="flex items-center gap-2">
                  <i className="fa-regular fa-calendar"></i>
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <i className="fa-regular fa-clock"></i>
                  {post.readTime}
                </span>
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 w-fit">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-orange-500/50"
              />
              <div>
                <p className="font-bold text-white">{post.author.name}</p>
                <p className="text-sm text-white/60">{post.author.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-[1fr_300px] gap-12">
        <div>
          <div className="p-6 bg-gradient-to-r from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20 mb-10">
            <p className="text-lg text-neutral-200 italic">"{post.excerpt}"</p>
          </div>

          {post.content.split("\n\n").map((block, i) =>
            block.startsWith("##") ? (
              <h2
                key={i}
                id={`section-${i}`}
                className="text-2xl md:text-3xl font-bold text-white mt-14 mb-6 flex items-center gap-4 scroll-mt-24"
              >
                <span className="w-10 h-10 flex items-center justify-center bg-orange-500/10 rounded-xl border border-orange-500/30">
                  <i className="fa-solid fa-camera text-orange-500"></i>
                </span>
                {block.replace("##", "").trim()}
              </h2>
            ) : (
              <p
                key={i}
                className="text-neutral-300 leading-relaxed mb-6 text-lg"
              >
                {block}
              </p>
            ),
          )}
        </div>

        <aside className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="p-6 bg-[#111111] rounded-2xl border border-[#262626]">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/30">
                  <i className="fa-solid fa-list text-orange-500"></i>
                </div>
                <h3 className="font-bold text-white">محتويات المقال</h3>
              </div>

              <nav className="space-y-2">
                {post.content
                  .split("\n\n")
                  .filter((p) => p.startsWith("##"))
                  .map((h, i) => (
                    <a
                      key={i}
                      href={`#section-${i}`}
                      className="flex items-center gap-3 p-3 rounded-xl text-neutral-400 hover:text-orange-500 hover:bg-orange-500/5 transition-all group"
                    >
                      <span className="w-6 h-6 bg-[#1a1a1a] rounded-lg text-xs font-bold flex items-center justify-center group-hover:text-orange-500">
                        {i + 1}
                      </span>
                      <span className="text-sm">
                        {h.replace("##", "").trim()}
                      </span>
                    </a>
                  ))}
              </nav>
            </div>

            <div className="p-6 bg-[#111111] rounded-2xl border border-[#262626]">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
                  <i className="fa-regular fa-clock text-orange-500 text-xl mb-2"></i>
                  <p className="text-white font-bold">{post.readTime}</p>
                  <p className="text-neutral-500 text-xs">وقت القراءة</p>
                </div>

                <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
                  <i className="fa-regular fa-calendar text-orange-500 text-xl mb-2"></i>
                  <p className="text-white font-bold text-sm">{post.date}</p>
                  <p className="text-neutral-500 text-xs">تاريخ النشر</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20">
              <div className="text-center">
                <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="fa-solid fa-envelope text-orange-500 text-xl"></i>
                </div>
                <h3 className="font-bold text-white mb-2">لا تفوّت جديدنا</h3>
                <p className="text-neutral-400 text-sm mb-4">
                  اشترك للحصول على أحدث المقالات
                </p>
                <Link
                  to="/blogs"
                  className="block w-full py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors"
                >
                  تصفح المزيد
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <RelatedPosts />
    </article>
  );
}

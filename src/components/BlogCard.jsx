import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  return (
    <article className="group relative bg-[#161616] rounded-3xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500">
      <Link to={`/blogs/${post.slug}`} className="block">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">

          {/* IMAGE */}
          <div className="relative h-64 md:h-[400px] overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {post.featured && (
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-xs font-semibold rounded-full">
                  ⭐ مميز
                </span>
              </div>
            )}
          </div>

          {/* CONTENT */}
          <div className="p-6 md:p-10 flex flex-col justify-between bg-[#161616]">

            {/* META */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
                {post.category}
              </span>

              <span className="text-sm text-neutral-500">
                {post.readTime}
              </span>
            </div>

            {/* TITLE */}
            <h2 className="text-xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors leading-tight">
              {post.title}
            </h2>

            {/* EXCERPT */}
            <p className="text-neutral-400 mb-6 line-clamp-3 leading-relaxed text-sm md:text-base">
              {post.excerpt}
            </p>

            {/* FOOTER */}
            <div className="flex items-center justify-between gap-4 mt-auto">

              {/* AUTHOR */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover ring-2 ring-[#262626]"
                  />
                  <div className="absolute -bottom-1 -left-1 w-3.5 h-3.5 bg-orange-500 rounded-full border-2 border-[#161616]" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    {post.author.name}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {post.date}
                  </p>
                </div>
              </div>

              {/* CTA */}
              <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300 whitespace-nowrap">
                اقرأ المقال
                <svg
                  className="w-5 h-5 rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>

            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

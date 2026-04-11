export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0a0a0a]">

      <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />


      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">

          <div className="inline-flex items-center gap-2 pt-15 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-sm font-medium text-neutral-300">
              مرحباً بك في عدسة
            </span>
          </div>


          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            اكتشف <span className="gradient-text">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>


          <p className="text-xl md:text-2xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>


          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <a
              href="/blogs"
              className="btn-primary inline-flex items-center justify-center gap-2 group"
            >
              <span>استكشف المقالات</span>
              <i className="fa-solid fa-arrow-left transition-transform group-hover:-translate-x-1"></i>
            </a>

            <a
              href="/about"
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-circle-info"></i>
              <span>اعرف المزيد</span>
            </a>
          </div>


          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <Stat icon="fa-newspaper" value="+50" label="مقالة" />
            <Stat icon="fa-users" value="+10 ألف" label="قارئ" />
            <Stat icon="fa-folder-open" value="4" label="تصنيفات" />
            <Stat icon="fa-pen-nib" value="6" label="كاتب" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }) {
  return (
    <div className="glass-card p-4 hover:scale-105 transition-transform duration-300 text-center">
      <i className={`fa-solid ${icon} text-2xl text-orange-500 mb-1`}></i>
      <p className="text-2xl md:text-3xl font-bold gradient-text">{value}</p>
      <p className="text-neutral-500 text-sm">{label}</p>
    </div>
  );
}

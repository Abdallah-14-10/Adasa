import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a0a] text-neutral-300 overflow-hidden border-t border-[#262626]">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div
                className="w-11 h-11 bg-gradient-to-br from-orange-500 to-orange-600
                           rounded-xl flex items-center justify-center
                           group-hover:scale-105 transition-all duration-300"
                style={{ boxShadow: "0 4px 20px rgba(249,115,22,.3)" }}
              >
                <span className="text-white font-bold text-xl">ع</span>
              </div>
              <span className="text-xl font-bold text-white">عدسة</span>
            </Link>

            <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
              ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="flex gap-2">
              <SocialLink href="https://twitter.com/adasah" icon="twitter" />
              <SocialLink href="https://github.com/adasah" icon="github" />
              <SocialLink
                href="https://linkedin.com/company/adasah"
                icon="linkedin"
              />
              <SocialLink href="https://youtube.com/@adasah" icon="youtube" />
            </div>
          </div>

          <FooterLinks title="استكشف">
            <FooterLink to="/">الرئيسية</FooterLink>
            <FooterLink to="/blogs">المدونة</FooterLink>
            <FooterLink to="/about">من نحن</FooterLink>
          </FooterLinks>

          <FooterLinks title="التصنيفات">
            <FooterLink to="/blogs?category=إضاءة">إضاءة</FooterLink>
            <FooterLink to="/blogs?category=بورتريه">بورتريه</FooterLink>
            <FooterLink to="/blogs?category=مناظر طبيعية">
              مناظر طبيعية
            </FooterLink>
            <FooterLink to="/blogs?category=تقنيات">تقنيات</FooterLink>
          </FooterLinks>

          <div>
            <FooterTitle>ابقى على اطلاع</FooterTitle>
            <p className="text-sm text-neutral-500 mb-4">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>

            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full px-4 py-3 bg-[#161616] border border-[#262626]
                           rounded-xl text-sm text-white
                           focus:outline-none focus:border-orange-500
                           placeholder-neutral-600"
              />
              <button className="w-full btn-primary text-sm">اشترك</button>
            </form>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-600">
              © 2026 عدسة. صنع بكل{" "}
              <strong className="text-orange-500">Ahmed Magdy</strong> جميع
              الحقوق محفوظة.
            </p>

            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-sm text-neutral-600 hover:text-orange-500 transition-colors"
              >
                سياسة الخصوصية
              </Link>
              <Link
                to="/terms"
                className="text-sm text-neutral-600 hover:text-orange-500 transition-colors"
              >
                شروط الخدمة
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterTitle({ children }) {
  return (
    <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
      <span className="w-8 h-0.5 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"></span>
      {children}
    </h3>
  );
}

function FooterLinks({ title, children }) {
  return (
    <div>
      <FooterTitle>{title}</FooterTitle>
      <ul className="space-y-4">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link
        to={to}
        className="text-sm text-neutral-500 hover:text-orange-500
                   transition-colors flex items-center gap-2 group"
      >
        <svg
          className="w-4 h-4 opacity-0 -mr-4
                     group-hover:opacity-100 group-hover:mr-0
                     transition-all text-orange-500 rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
        {children}
      </Link>
    </li>
  );
}

function SocialLink({ href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 bg-[#161616] border border-[#262626]
                 rounded-xl flex items-center justify-center
                 text-neutral-500 hover:text-white
                 hover:bg-gradient-to-br hover:from-orange-500 hover:to-orange-600
                 hover:border-transparent transition-all hover:scale-110"
    >
      <i className={`fa-brands fa-${icon}`} />
    </a>
  );
}

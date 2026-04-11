import { Link } from "react-router-dom";

export default function RelatedPosts() {
  return (
    <div className="mt-20 pt-12 border-t border-[#262626] max-w-7xl mx-auto px-4 py-12 grid  gap-12">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <span className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center border border-orange-500/30">
            <i className="fa-solid fa-images text-orange-500 text-xl"></i>
          </span>

          <div>
            <h2 className="text-2xl font-bold text-white">مقالات قد تعجبك</h2>
            <p className="text-neutral-500 text-sm">
              استكشف المزيد من المحتوى المميز
            </p>
          </div>
        </div>

        <Link
          to="/blog"
          className="hidden sm:flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors group"
        >
          عرض الكل
          <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
        </Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/blog/street-photography-guide"
          className="group relative bg-[#111111] rounded-2xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500"
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1517732306149-e8f829eb588a?w=800&h=400&fit=crop"
              alt="تصوير الشارع"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent"></div>
            <span className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
              بورتريه
            </span>
          </div>

          <div className="p-5">
            <h3 className="font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-3">
              تصوير الشارع: فن التقاط الحياة اليومية
            </h3>

            <div className="flex items-center justify-between text-sm text-neutral-500">
              <span className="flex items-center gap-2">
                <img
                  src="https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop&crop=face"
                  alt="نادر سعيد"
                  className="w-6 h-6 rounded-full"
                />
                نادر سعيد
              </span>
              <span>7 دقائق للقراءة</span>
            </div>
          </div>
        </Link>

        <Link
          to="/blog/wedding-photography-guide"
          className="group relative bg-[#111111] rounded-2xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500"
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=400&fit=crop"
              alt="تصوير حفلات الزفاف"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent"></div>
            <span className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
              بورتريه
            </span>
          </div>

          <div className="p-5">
            <h3 className="font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-3">
              تصوير حفلات الزفاف: دليل المصور المحترف
            </h3>

            <div className="flex items-center justify-between text-sm text-neutral-500">
              <span className="flex items-center gap-2">
                <img
                  src="https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=100&h=100&fit=crop&crop=face"
                  alt="منصور الزهراني"
                  className="w-6 h-6 rounded-full"
                />
                منصور الزهراني
              </span>
              <span>11 دقائق للقراءة</span>
            </div>
          </div>
        </Link>

        <Link
          to="/blog/sports-action-photography"
          className="group relative bg-[#111111] rounded-2xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500"
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop"
              alt="تصوير الرياضة"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent"></div>
            <span className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
              بورتريه
            </span>
          </div>

          <div className="p-5">
            <h3 className="font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-3">
              تصوير الرياضة والحركة: تجميد اللحظة الحاسمة
            </h3>

            <div className="flex items-center justify-between text-sm text-neutral-500">
              <span className="flex items-center gap-2">
                <img
                  src="https://images.unsplash.com/photo-1580518324671-c2f0833a3af3?w=100&h=100&fit=crop&crop=face"
                  alt="أحمد الشهري"
                  className="w-6 h-6 rounded-full"
                />
                أحمد الشهري
              </span>
              <span>10 دقائق للقراءة</span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

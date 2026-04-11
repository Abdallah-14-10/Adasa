import { Link } from "react-router-dom";
import CategoryCard from "./CategoryCard";
CategoryCard;
const categories = [
  {
    name: "إضاءة",
    count: 3,
    icon: "fa-sun",
    color: "from-orange-500 to-yellow-500",
    delay: 0,
  },
  {
    name: "بورتريه",
    count: 3,
    icon: "fa-user",
    color: "from-orange-600 to-orange-400",
    delay: 100,
  },
  {
    name: "مناظر طبيعية",
    count: 2,
    icon: "fa-mountain-sun",
    color: "from-orange-500 to-yellow-500",
    delay: 200,
  },
  {
    name: "تقنيات",
    count: 5,
    icon: "fa-sliders",
    color: "from-orange-500 to-yellow-500",
    delay: 300,
  },
  {
    name: "معدات",
    count: 3,
    icon: "fa-camera",
    color: "from-orange-500 to-yellow-500",
    delay: 400,
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-24 bg-[#111111] relative border-y border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-label mb-4 inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            التصنيفات
          </span>

          <h2 className="section-title text-white">استكشف حسب الموضوع</h2>
          <p className="section-subtitle max-w-lg mx-auto">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat) => (
            <CategoryCard key={cat.name} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}

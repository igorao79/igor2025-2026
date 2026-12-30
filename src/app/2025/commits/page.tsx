import Link from "next/link";
import { BsGraphUp } from "react-icons/bs";
import { legacy as commitData } from "@/data/legacy";

const technologies = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "SQL",
  "Git", "Docker", "AWS", "Supabase", "Vite", "Tailwind", "Go",
];

export default function Commits() {
  const maxCommits = Math.max(...commitData.breakdown.map(m => m.commits));

  return (
    <div className="min-h-screen bg-black bg-opacity-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/2025" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Назад к итогам
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-lg flex items-center justify-center gap-3">
            <BsGraphUp size={32} className="text-blue-400" />
            Активность на GitHub в 2025 году
          </h1>
        </div>

        {/* Chart */}
        <div className="bg-transparent border border-white border-opacity-30 backdrop-blur-sm rounded-2xl p-6 mb-8">
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-white mb-2">{commitData.total} вкладов</div>
            <div className="text-xl text-blue-300">Коммиты и другие действия на GitHub</div>
          </div>
          <h2 className="text-2xl font-bold text-white text-center mb-6">Активность по месяцам</h2>
          <div className="flex items-end justify-center gap-0.5 sm:gap-1 md:gap-2 h-48 sm:h-64">
            {commitData.breakdown.map((month, index) => (
              <div key={index} className="flex flex-col items-center gap-1 sm:gap-2 flex-shrink-0">
                <div
                  className="bg-blue-500 rounded-t w-4 sm:w-6 md:w-8 transition-all duration-500 hover:bg-blue-400"
                  style={{
                    height: `${(month.commits / maxCommits) * 140}px`,
                    minHeight: '4px'
                  }}
                ></div>
                <div className="text-xs text-white font-medium text-center hidden sm:block">
                  {month.month.slice(0, 3)}
                </div>
                <div className="text-xs text-blue-300 font-bold hidden sm:block">{month.commits}</div>
                {/* Мобильная версия - только сокращенные названия */}
                <div className="text-xs text-white font-medium text-center sm:hidden">
                  {month.month.slice(0, 1)}
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* Technologies */}
        <div className="mt-8 text-center">
          <h3 className="text-lg font-semibold text-white mb-4">Использованные технологии</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-transparent text-white rounded-full border border-white border-opacity-30 backdrop-blur-sm text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { StatsCard } from "@/components/StatsCard";
import { BsGraphUp, BsRocket } from "react-icons/bs";
import { legacy } from "@/data/legacy";

const cards = [
  { href: "commits", number: String(legacy.total), label: "Вкладов", description: "на GitHub в 2025 году", Icon: BsGraphUp },
  { href: "projects", number: "30+", label: "Проектов", description: "сделано", Icon: BsRocket },
];

export default function Home2025() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center px-4">
      <Link href="/" className="absolute top-5 left-5 z-10 rounded-lg bg-black/50 px-4 py-2 text-blue-300 hover:text-white">
        ← Все годы
      </Link>
      <div className="container mx-auto py-12 pt-26 lg:pt-24">
        <div className="text-center mb-8 sm:mb-12 relative">
          <div className="relative inline-block">
            <Image
              src="/images/logo.webp" alt="igorao79" width={200} height={200}
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 mx-auto rounded-full"
              priority
            />
            <Image
              src="/images/shapka.webp" alt="" width={220} height={220}
              className="absolute -top-8 sm:-top-11 lg:-top-15 left-2 sm:left-3 w-full h-full object-cover rounded-full animate-fall"
              priority
            />
          </div>
        </div>
        <div className="text-center mb-12 sm:mb-16 px-2 sm:px-4 relative">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-4 drop-shadow-lg leading-tight">
            Итоги программирования{" "}
            <a href="https://github.com/igorao79" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
              igorao79
            </a>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white mb-2 drop-shadow-lg">2025 год</p>
          <div className="h-1 bg-white mx-auto animate-expand-line" />
        </div>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {cards.map(({ href, Icon, ...props }) => (
            <Link key={href} href={`/2025/${href}`}>
              <StatsCard {...props} icon={<Icon size={48} />} />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Scenery, SiteHeader, Ornament } from "@/components/Skyline";
import { firstYear, validYear } from "@/lib/years";
import { report, username } from "@/lib/github";
import YearReport from "./YearReport";
import "./report.css";

type Props = { params: Promise<{ year: string }> };

export async function generateMetadata({ params }: Props) {
  const year = validYear((await params).year);
  return { title: year ? `Итоги ${year} года` : "Год не найден" };
}

async function YearData({ year }: { year: number }) {
  const data = await report(year);
  return <YearReport year={year} user={username} data={data} />;
}

export default async function Year({ params }: Props) {
  await connection();
  const year = validYear((await params).year);
  if (!year || year === firstYear) notFound();
  return (
    <>
      <SiteHeader />
      <main>
        <div className="year-sky">
          <Scenery year={year} />
          <div className="wrap year-title">
            <Link className="back" href="/"><FiArrowLeft aria-hidden size={18} /> Все годы</Link>
            <h1 className="pixel-title">Итоги {year}</h1>
          </div>
        </div>
        <div className="wrap year-content">
          <Suspense fallback={<p className="loading" role="status">Загружаю активность GitHub…</p>}>
            <YearData year={year} />
          </Suspense>
        </div>
        <Ornament />
      </main>
    </>
  );
}

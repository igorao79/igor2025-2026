import Link from "next/link";
import { connection } from "next/server";
import { FiArrowRight } from "react-icons/fi";
import { Ornament, PixelFolder, Scenery, SiteHeader } from "@/components/Skyline";
import { archiveYears } from "@/lib/years";

export default async function Archive() {
  await connection();
  const years = archiveYears();
  return (
    <>
      <SiteHeader />
      <main>
        <div className="panorama">
          <Scenery />
          <div className="wrap intro">
            <h1 className="pixel-title">Итоги года<span className="cursor" aria-hidden="true" /></h1>
            <p>Мой путь в программировании по годам</p>
          </div>
        </div>
        <section className="wrap archive" aria-labelledby="pick-year">
          <h2 id="pick-year"><PixelFolder /> Выбери год</h2>
          <div className="covers">
            {years.map((year) => (
              <Link key={year} className="cover" href={`/${year}`} aria-label={`Открыть итоги за ${year} год`}>
                <Scenery year={year} />
                <div className="cover-copy">
                  <h3>{year}</h3>
                  <span>Открыть итоги <FiArrowRight aria-hidden size={20} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <Ornament />
      </main>
    </>
  );
}

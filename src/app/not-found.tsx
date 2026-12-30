import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { SiteHeader, Scenery } from "@/components/Skyline";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="panorama">
        <Scenery />
        <div className="wrap intro">
          <h1 className="pixel-title">404</h1>
          <p>Такой страницы нет в архиве.</p>
          <Link className="back mt-5" href="/"><FiArrowLeft aria-hidden /> Все годы</Link>
        </div>
      </main>
    </>
  );
}

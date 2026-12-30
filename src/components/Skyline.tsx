import Link from "next/link";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { username } from "@/lib/github";
import { cover, coverTint } from "@/lib/years";

export function SiteHeader() {
  return (
    <header className="wrap site-header">
      <Link href="/" className="brand" aria-label={username + " — все годы"}>
        <Image src="/images/logo.webp" width={44} height={44} alt="" priority />
        {username}
      </Link>
      <a className="github-link" href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">
        <FaGithub aria-hidden size={20} /> GitHub <FiArrowUpRight aria-hidden size={17} />
      </a>
    </header>
  );
}

export function Scenery({ year }: { year?: number }) {
  const scene = year ? cover(year) : "summit";
  const hue = year ? coverTint(year) : 0;
  return (
    <div className={`scenery ${scene}`} aria-hidden="true"
      style={hue ? { filter: `hue-rotate(${hue}deg)` } : undefined}>
      <Image src={`/images/years/${scene}.webp`} alt="" fill unoptimized priority={!year} />
      {scene === "summit" && (
        <>
          <i className="star s1" /><i className="star s2" /><i className="star s3" />
          <i className="star s4" /><i className="star s5" />
          <i className="embers" /><i className="campfire" />
        </>
      )}
    </div>
  );
}

export function PixelFolder() {
  return (
    <svg width="30" height="24" viewBox="0 0 20 16" fill="none" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#8160ef" d="M1 1h7v1h2v1h8v1h1v10H1z" />
      <path fill="#c4b3ff" d="M1 2h7v1H1zM2 5h15v4H2z" />
      <path fill="#a38afb" d="M1 7h18v7h-1v1H2v-1H1z" />
      <path fill="#beaaff" d="M1 7h18v1H1z" />
    </svg>
  );
}

export function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <svg width="70" height="20" viewBox="0 0 70 20" fill="currentColor" shapeRendering="crispEdges">
        <path d="M34 1h2v5h2v2h4v3h-4v2h-2v5h-2v-5h-2v-2h-4V8h4V6h2z"/>
        <path opacity=".55" d="M8 5h2v3h3v2h-3v3H8v-3H5V8h3zm52 0h2v3h3v2h-3v3h-2v-3h-3V8h3z"/>
      </svg>
    </div>
  );
}

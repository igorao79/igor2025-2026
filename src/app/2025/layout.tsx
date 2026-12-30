import PixelSnow from "@/components/PixelSnow";

export const metadata = { title: "Итоги программирования за 2025 год" };

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="legacy">
      <PixelSnow
        style={{ zIndex: 0, position: "fixed", pointerEvents: "none" }}
        minFlakeSize={1.5} pixelResolution={150} speed={1} density={0.2}
        direction={135} brightness={1.2}
      />
      {children}
    </div>
  );
}

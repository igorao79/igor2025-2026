import { legacy } from "@/data/legacy";
import { activity } from "@/lib/github";
import { validYear } from "@/lib/years";

export async function GET(request: Request) {
  const input = new URL(request.url).searchParams.get("year") ?? String(legacy.year);
  const year = validYear(input);
  if (!year) return Response.json({ error: "Неизвестный год" }, { status: 400 });
  if (year === legacy.year) return Response.json(legacy);

  const { commits, days, publicOnly, asOf } = await activity(year);
  return Response.json(
    { year, total: commits, days, publicOnly, asOf },
    { status: commits === null ? 503 : 200 },
  );
}

import { useMemo, useState, type KeyboardEvent } from "react";
import { daysOfYear, monthNames } from "@/lib/years";

const dateFormat = new Intl.DateTimeFormat("ru", { day: "numeric", month: "long", timeZone: "UTC" });
const numbers = new Intl.NumberFormat("ru-RU");
const plurals = new Intl.PluralRules("ru");

function actions(count: number) {
  const rule = plurals.select(count);
  const noun = rule === "one" ? "действие" : rule === "few" ? "действия" : "действий";
  return numbers.format(count) + " " + noun;
}

function calendarData(year: number, values: number[]) {
  const sorted = values.filter(Boolean).sort((a, b) => a - b);
  const thresholds = [0.25, 0.5, 0.75].map((n) => sorted[Math.floor(sorted.length * n)]);
  const months = Array<number>(12).fill(0);
  const dates = daysOfYear(year).map((date, index) => {
    const count = values[index];
    months[date.getUTCMonth()] += count;
    return {
      index, date, label: dateFormat.format(date) + " · " + actions(count),
      level: count ? 1 + thresholds.filter((n) => count > n).length : 0,
    };
  });
  const july = dates.findIndex((day) => day.date.getUTCMonth() === 6);
  const halves = [dates.slice(0, july), dates.slice(july)].map((half) => {
    const offset = (half[0].date.getUTCDay() + 6) % 7;
    const weeks = Math.ceil((half.length + offset) / 7);
    return { half, offset, weeks };
  });
  return { dates, months, halves, total: sorted.reduce((a, b) => a + b, 0), active: sorted.length };
}

type Props = { year: number; values: number[]; publicOnly: boolean };

export function Calendar({ year, values, publicOnly }: Props) {
  const [monthly, setMonthly] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const { dates, months, halves, total, active } = useMemo(() => calendarData(year, values), [year, values]);
  const maximum = Math.max(1, ...months);
  const peak = values.indexOf(Math.max(...values));

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const delta: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    if (!(event.key in delta)) return;
    event.preventDefault();
    document.getElementById(`day-${index + delta[event.key]}`)?.focus();
  }

  return (
    <>
      <div className="chart-heading">
        <div>
          <h2>Активность на GitHub</h2>
          <p>{actions(total)} <span>·</span> Активных дней — {active}</p>
        </div>
        <div role="group" aria-label="Период графика" className="periods">
          <button aria-pressed={!monthly} onClick={() => setMonthly(false)}>По дням</button>
          <button aria-pressed={monthly} onClick={() => setMonthly(true)}>По месяцам</button>
        </div>
      </div>
      {monthly ? (
        <div className="bars">
          {months.map((value, i) => (
            <div key={i} className={value === maximum ? "peak" : ""}>
              <strong>{numbers.format(value)}</strong>
              <i style={{ height: (value / maximum) * 72 + "%" }} />
              {monthNames[i]}
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="heatmap" role="group" aria-label="Календарь активности. Для выбора дня используйте стрелки.">
            {halves.map(({ half, weeks, offset }, i) => (
              <div className="semester" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }} key={i}>
                {half.map(({ index, date }, day) => {
                  const position = offset + day;
                  const column = 1 + Math.floor(position / 7);
                  return date.getUTCDate() === 1 ? (
                    <span key={index} style={{ gridColumn: column, gridRow: 1 }}>{monthNames[date.getUTCMonth()]}</span>
                  ) : null;
                })}
                {half.map(({ index, label, level }, day) => {
                  const position = offset + day;
                  return (
                    <button key={index} id={`day-${index}`} className={`cell tone-${level}`}
                      style={{ gridColumn: 1 + Math.floor(position / 7), gridRow: 2 + position % 7 }}
                      onPointerEnter={() => setSelected(index)} onFocus={() => setSelected(index)}
                      onClick={() => setSelected(index)} onKeyDown={(e) => navigate(e, index)}
                      tabIndex={index === (selected ?? peak) ? 0 : -1}
                      aria-label={label} aria-pressed={index === selected} />
                  );
                })}
              </div>
            ))}
          </div>
          <div className="chart-footer">
            <output>{selected !== null ? dates[selected].label : total ? "Пик активности — " + dates[peak].label : "Активности пока нет"}</output>
            <div className="legend" aria-hidden="true">Меньше {[0,1,2,3,4].map((n) => <i key={n} className={`tone-${n}`} />)} Больше</div>
          </div>
        </>
      )}
      <p className="source-note">
        {publicOnly ? "Коммиты подсчитаны по публичному поиску GitHub." : "Число коммитов взято из профиля GitHub."}{" "}
        График учитывает и другие действия, например создание задач и пул-реквестов.
      </p>
    </>
  );
}

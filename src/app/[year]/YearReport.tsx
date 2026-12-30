"use client";

import { useState } from "react";
import { FiArrowUpRight, FiGitCommit, FiFolder, FiSearch, FiStar } from "react-icons/fi";
import type { Project, Report } from "@/lib/github";
import { Calendar } from "./Calendar";

type Props = { year: number; user: string; data: Report };

export default function YearReport({ year, user, data }: Props) {
  const [active, setActive] = useState("activity");
  const sections = [
    { id: "activity", title: "Коммиты", count: data.commits, Icon: FiGitCommit },
    { id: "work", title: "Проекты", count: data.projects?.length, Icon: FiFolder },
  ];
  return (
    <>
      <div className="report-switch" role="group" aria-label="Разделы итогов">
        {sections.map(({ id, title, count, Icon }) => (
          <button key={id} type="button" aria-pressed={active === id} aria-controls="detail"
            onClick={() => setActive(id)}>
            <Icon aria-hidden />
            <span>{title}</span>
            <strong>{count?.toLocaleString("ru-RU") ?? "—"}</strong>
          </button>
        ))}
      </div>
      <section className="report-detail" id="detail">
        {active === "activity" && (
          data.days
            ? <Calendar year={year} values={data.days} publicOnly={data.publicOnly} />
            : <Unavailable />
        )}
        {active === "work" && (
          data.projects ? <Projects projects={data.projects} user={user} year={year} /> : <Unavailable />
        )}
        {data.commits === null && active === "activity" && data.days && <p>GitHub не вернул число коммитов.</p>}
        {data.asOf && (
          <p className="source-note">Часть данных сохранена {data.asOf.split("-").reverse().join(".")}. GitHub временно недоступен.</p>
        )}
      </section>
    </>
  );
}

function Unavailable() {
  return <p>Не удалось получить данные GitHub. <button className="reset" onClick={() => location.reload()}>Попробовать снова</button></p>;
}

function Projects({ projects, year, user }: { projects: Project[]; year: number; user: string }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const languages = [...new Set(projects.flatMap((p) => p.language ? [p.language] : []))].sort();
  const filtered = projects.filter((item) =>
    (!language || item.language === language) &&
    (item.name + " " + (item.description ?? "")).toLowerCase().includes(query.toLowerCase().trim()),
  );

  return (
    <>
      <h2>Проекты на GitHub</h2>
      <p>Публичные репозитории, созданные в {year} году, без форков.</p>
      {!projects.length ? <p>Новых проектов пока нет.</p> : (
        <>
          <div className="project-picker">
            <label>
              <FiSearch aria-hidden />
              <input type="search" placeholder="Найти проект" aria-label="Найти проект"
                value={query} onChange={(event) => setQuery(event.target.value)} />
            </label>
            <select aria-label="Язык проекта" value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option value="">Все языки</option>
              {languages.map((lang) => <option key={lang}>{lang}</option>)}
            </select>
          </div>
          {!filtered.length && (
            <p role="status">Нет совпадений. <button className="reset" onClick={() => { setLanguage(""); setQuery(""); }}>Сбросить фильтры</button></p>
          )}
          <ul className="project-list">
            {filtered.map((project) => (
              <li key={project.name}>
                <a href={`https://github.com/${user}/${project.name}`} target="_blank" rel="noopener noreferrer">
                  <div>
                    <h3>{project.name}</h3>
                    {project.description && <p>{project.description}</p>}
                  </div>
                  <span className="project-meta">
                    {project.language && <span>{project.language}</span>}
                    {project.stars > 0 && <span><FiStar aria-label="Звёзд" /> {project.stars}</span>}
                    <time dateTime={project.date}>
                      {new Date(project.date).toLocaleDateString("ru", { timeZone: "UTC", day: "numeric", month: "short" })}
                    </time>
                  </span>
                  <FiArrowUpRight aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

import { Page, Timeline } from "./components";
import type { ReactNode } from "react";
import { profile, education, experience, projects, publications, achievements, skills, volunteering, extracurriculars, hobbies } from "./data";
import { Link, useParams } from "react-router-dom";

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-14"><h2 className="mb-6 font-serif text-2xl font-semibold">{title}</h2>{children}</section>
);

export const About = () => (
  <Page title="About">
    <div className="space-y-4 leading-relaxed text-slate-700">
      <p className="text-sm text-slate-500">{profile.affiliation} · {profile.location}</p>
      {profile.bio.map((p) => <p key={p}>{p}</p>)}
      <p className="mb-2 font-semibold text-ink">Research Interests</p>
      <div className="flex flex-wrap gap-2 pt-2">
        {profile.interests.map((i) => <span key={i} className="rounded-full bg-tint px-3 py-1 text-sm text-accent">{i}</span>)}
      </div>
    </div>
    <Block title="Education"><Timeline items={education} sub /></Block>
    <Block title="Experience"><Timeline items={experience} sub /></Block>
    <Block title="Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="mb-2 font-semibold">{group}</h3>
            <div className="flex flex-wrap gap-2">{items.map((s) => <span key={s} className="rounded-full border border-emerald-200 px-3 py-1 text-sm text-slate-700">{s}</span>)}</div>
          </div>
        ))}
      </div>
    </Block>
  </Page>
);

export const Projects = () => (
  <Page title="Projects">
    <div className="grid gap-5 sm:grid-cols-2">
      {projects.map((p, i) => (
        <article key={p.name} className="flex flex-col overflow-hidden rounded-lg border border-slate-200 transition-colors hover:border-accent">
          {p.image && (
            <img src={p.image} alt={`Screenshot of ${p.name}`} loading="lazy"
              onError={(e) => (e.currentTarget.style.display = "none")}
              className="aspect-video w-full object-cover" />
          )}
          <div className="flex flex-1 flex-col p-5">
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p className="mt-2 flex-1 text-slate-700">{p.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded bg-tint px-2 py-0.5 text-xs text-accent">{t}</span>)}</div>
                <Link to={`/projects/${i}`} className="mt-4 text-sm font-medium text-accent hover:underline">View details →</Link>
            </div>
        </article>
      ))}
    </div>
  </Page>
);

export const Publications = () => (
  <Page title="Publications">
    <ul className="space-y-6">
      {[...publications].sort((a, b) => b.year - a.year).map((p) => (
        <li key={p.title} className="flex gap-4">
          <span className="w-12 shrink-0 font-serif text-xl text-emerald-600">{p.year}</span>
          <div>
            <h2 className="font-semibold leading-snug">{p.link ? <a href={p.link} target="_blank" rel="noreferrer" className="hover:text-accent hover:underline">{p.title}</a> : p.title}</h2>
            <p className="text-sm text-slate-600">{p.authors}</p>
            <p className="text-sm italic text-slate-600">{p.venue} <span className="ml-2 rounded bg-tint px-2 py-0.5 text-xs not-italic text-accent">{p.status}</span></p>
          </div>
        </li>
      ))}
    </ul>
  </Page>
);

export const Achievements = () => (
  <Page title="Achievements">
    <ul className="space-y-3">
      {achievements.map((a) => (
        <li key={a.text} className="flex gap-4 rounded-lg border border-slate-200 p-4">
          <span className="w-12 shrink-0 font-semibold text-accent">{a.year}</span>
          {a.link ? (
            <a href={a.link} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent hover:underline">{a.text}</a>
          ) : (
            <span>{a.text}</span>
          )}
        </li>
      ))}
    </ul>
  </Page>
);


export const BeyondResearch = () => (
  <Page title="Beyond Research">
    <p className="max-w-xl text-slate-700"></p>
    <Block title="Leadership and Community Engagement"><Timeline items={volunteering} sub /></Block>
    <Block title="Extracurricular Activities">
      <div className="grid gap-5 sm:grid-cols-2">
        {extracurriculars.map((a) => (
          <article key={a.title} className="rounded-lg border border-slate-200 p-5 transition-colors hover:border-accent">
            <h3 className="font-semibold">{a.title}</h3>
            <p className="text-sm text-accent">{a.org} · {a.period}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{a.points.map((x) => <li key={x}>{x}</li>)}</ul>
            {a.gallery && (
              <div className="mt-4 grid gap-4">
                {a.gallery.map((g) => (
                  <figure key={g.src}>
                    <img src={g.src} alt={g.caption} loading="lazy"
                      onError={(ev) => (ev.currentTarget.style.display = "none")}
                      className="aspect-video w-full rounded-lg border border-slate-200 object-cover" />
                    <figcaption className="mt-1 text-sm text-slate-500">{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Block>
    <Block title="Hobbies">
      <div className="space-y-6">
        {hobbies.map((h) => (
          <article key={h.name} className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold">{h.name}</h3>
            <p className="mt-1 text-slate-700">{h.description}</p>
            {h.images && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {h.images.map((g) => (
                  <figure key={g.src}>
                    <img src={g.src} alt={g.caption} loading="lazy"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                      className="aspect-video w-full rounded-lg border border-slate-200 object-cover" />
                    <figcaption className="mt-1 text-sm text-slate-500">{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Block>
  </Page>
);


export const ProjectDetail = () => {
  const { id } = useParams();
  const p = projects[Number(id)];

  if (!p) {
    return (
      <Page title="Project not found">
        <Link to="/projects" className="text-accent hover:underline">
          ← Back to projects
        </Link>
      </Page>
    );
  }

  return (
    <Page title={p.name}>
      <Link
        to="/projects"
        className="mb-6 inline-block text-sm text-accent hover:underline"
      >
        ← Back to projects
      </Link>

      {p.image && (
        <img
          src={p.image}
          alt={`Screenshot of ${p.name}`}
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="mb-6 aspect-video w-full rounded-lg object-cover"
        />
      )}

      <div className="space-y-4 leading-relaxed text-slate-700">
        <p>{p.description}</p>
        {!p.content && p.details?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {p.content && (
        <div className="mt-6 space-y-6 leading-relaxed text-slate-700">
          {p.content.map((block, index) => {

            if (block.type === "heading") {
              return (
                <h2 key={index} className="mt-8 font-serif text-2xl font-semibold text-ink">
                  {block.text}
                </h2>
              );
            }
            // if (block.type === "paragraph") {
            //   return <p key={index}>{block.text}</p>;
            // }
            if (block.type === "paragraph") {
              const parts = block.text.split(
                /(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g,
              );

              return (
                <p key={index}>
                  {parts.map((part, partIndex) => {
                    if (partIndex % 2 === 0) {
                      return part;
                    }

                    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);

                    if (link) {
                      const [, label, url] = link;

                      return (
                        <a
                          key={partIndex}
                          href={url}
                          className="text-accent underline underline-offset-2"
                        >
                          {label}
                        </a>
                      );
                    }

                    return (
                      <strong key={partIndex} className="font-semibold">
                        {part.slice(2, -2)}
                      </strong>
                    );
                  })}
                </p>
              );
            }
            const images = block.type === "image-row" ? block.images : [block];

            return (
              <div key={index} className="flex flex-wrap items-start gap-6">
                {images.map((image) => (
                  <figure key={image.src} className="min-w-0 flex-1 basis-56">
                    <img
                      src={image.src}
                      alt={image.caption}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                      className="mx-auto block h-auto max-h-[32rem] max-w-full rounded-lg object-contain"
                    />
                    <figcaption className="mt-2 text-center text-sm text-slate-500">
                      {image.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {!p.content && p.gallery && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {p.gallery.map((image) => (
            <figure key={image.src}>
              <img
                src={image.src}
                alt={image.caption}
                loading="lazy"
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="aspect-video w-full rounded-lg border border-slate-200 object-cover"
              />
              <figcaption className="mt-2 text-sm text-slate-500">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {p.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-tint px-2 py-0.5 text-xs text-accent"
          >
            {tag}
          </span>
        ))}
      </div>

      {p.link && (
        <a
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-md border border-slate-300 px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          View on GitHub ↗
        </a>
      )}
    </Page>
  );
};

// export const ProjectDetail = () => {
//   const { id } = useParams();
//   const p = projects[Number(id)];
//   if (!p) return <Page title="Project not found"><Link to="/projects" className="text-accent hover:underline">← Back to projects</Link></Page>;
//   return (
//     <Page title={p.name}>
//       <Link to="/projects" className="mb-6 inline-block text-sm text-accent hover:underline">← Back to projects</Link>
//       {p.image && <img src={p.image} alt={`Screenshot of ${p.name}`} className="mb-6 aspect-video w-full rounded-lg object-cover" />}
//       <div className="space-y-4 leading-relaxed text-slate-700">
//         <p>{p.description}</p>
//         {p.details?.map((d) => <p key={d}>{d}</p>)}
//       </div>
//       {p.gallery && (
//         <div className="mt-8 grid gap-6 sm:grid-cols-2">
//           {p.gallery.map((g) => (
//             <figure key={g.src}>
//               <img src={g.src} alt={g.caption} loading="lazy"
//                 onError={(e) => (e.currentTarget.style.display = "none")}
//                 className="aspect-video w-full rounded-lg border border-slate-200 object-cover" />
//               <figcaption className="mt-2 text-sm text-slate-500">{g.caption}</figcaption>
//             </figure>
//           ))}
//         </div>
//       )}
//       <div className="mt-8 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="rounded bg-tint px-2 py-0.5 text-xs text-accent">{t}</span>)}</div>
//       {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-md border border-slate-300 px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent">View on GitHub</a>}
//     </Page>
//   );
// };
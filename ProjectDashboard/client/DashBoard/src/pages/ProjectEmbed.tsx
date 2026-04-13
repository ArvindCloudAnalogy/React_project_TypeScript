import { useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { DEFAULT_PROJECT_ID, getProjectById } from "../config/projects";

type FrameProps = {
  url: string;
  title: string;
};

function ProjectPreviewFrame({ url, title }: FrameProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gradient-to-b from-slate-50 to-slate-100"
          role="status"
          aria-live="polite"
        >
          <div
            className="h-9 w-9 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-500"
            aria-hidden
          />
          <p className="text-sm text-slate-500">Loading preview…</p>
        </div>
      )}
      <iframe
        src={url}
        title={title}
        onLoad={() => setLoaded(true)}
        className={[
          "block h-full min-h-[20rem] w-full border-0",
          loaded ? "opacity-100" : "opacity-0",
          "transition-opacity duration-300",
        ].join(" ")}
      />
    </>
  );
}

export default function ProjectEmbed() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectId ? getProjectById(projectId) : undefined;

  if (!projectId || !project) {
    return <Navigate to={`/dashboard/project/${DEFAULT_PROJECT_ID}`} replace />;
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-slate-200/90 bg-white px-4 py-3 sm:px-5">
        <div className="mx-auto flex max-w-[100rem] flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
              {project.name}
            </h1>
            <p className="mt-0.5 truncate font-mono text-[11px] text-slate-500 sm:text-xs">{project.url}</p>
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-800"
          >
            Open in new tab
            <span className="text-indigo-500" aria-hidden>
              ↗
            </span>
          </a>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 p-3 sm:p-4">
        <div className="relative h-full min-h-[12rem] overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_-4px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/80">
          <ProjectPreviewFrame key={project.url} url={project.url} title={project.name} />
        </div>
      </div>
    </div>
  );
}

/** Sidebar targets — add entries here as you spin up more local apps. */
export const PROJECTS = [
  {
    id: "weather",
    name: "Weather App",
    hint: "localhost:5174",
    url: "http://localhost:5174",
  },
  {
    id: "upload",
    name: "Upload file",
    hint: "localhost:5175",
    url: "http://localhost:5175",
  },
  {
    id: "todo",
    name: "Todo App",
    hint: "localhost:5176",
    url: "http://localhost:5176",
  },
  {
    id: "ems",
    name: "EMS",
    hint: "localhost:5177",
    url: "http://localhost:5177",
  },
] as const;

export type ProjectId = (typeof PROJECTS)[number]["id"];

export const DEFAULT_PROJECT_ID: ProjectId = PROJECTS[0].id;

export function getProjectById(id: string) {
  return PROJECTS.find((p) => p.id === id);
}

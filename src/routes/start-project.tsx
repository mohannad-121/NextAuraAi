import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ProjectRequestModal } from "@/components/landing/ProjectRequestModal";

export const Route = createFileRoute("/start-project")({
  head: () => ({
    meta: [
      { title: "Start a Project | NextAura AI" },
      {
        name: "description",
        content:
          "Tell NextAura AI about your website, AI assistant, automation, or custom software project.",
      },
    ],
  }),
  component: StartProjectPage,
});

function StartProjectPage() {
  const navigate = useNavigate();

  return <ProjectRequestModal open presentation="page" onClose={() => navigate({ to: "/" })} />;
}

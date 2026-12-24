import { Link } from "@tanstack/react-router";
import type { Project, TestRun } from "@testcraft/types";
import type { ReactNode } from "react";

import { MetaPill } from "@/components/ui/MetaPill";
import { formatCiRunName } from "@/features/dashboard/format";
import { RunAvatarBubble } from "@/features/testRuns/RunAvatarBubble";

interface DashboardRunRowProps {
  testId: string;
  run: TestRun;
  project: Project | undefined;
  badgeClass: string;
  badgeIcon: ReactNode;
  results: ReactNode;
  time: ReactNode;
}

export const DashboardRunRow = ({
  testId,
  run,
  project,
  badgeClass,
  badgeIcon,
  results,
  time,
}: DashboardRunRowProps) => (
  <tr
    data-testid={testId}
    className="group border-b border-border/60 transition-colors last:border-b-0 hover:bg-base-300"
  >
    <td>
      <Link
        to="/projects/$projectId/runs/$runId"
        params={{ projectId: run.project_id, runId: run.id }}
        className="flex min-w-56 items-center gap-2.5"
      >
        <RunAvatarBubble
          badgeClass={badgeClass}
          badgeIcon={badgeIcon}
          executedByName={run.executed_by_name}
          source={run.source}
        />
        <span className="flex min-w-0 flex-col">
          <span
            className="truncate text-sm font-semibold group-hover:underline"
            title={run.name}
          >
            {formatCiRunName(run.name)}
          </span>
          <span className="truncate text-xs text-fg-subtle">
            {run.environment}
            {run.source && ` · ${run.source}`}
          </span>
        </span>
      </Link>
    </td>
    <td>
      {project ? (
        <Link
          to="/projects/$projectId/runs"
          params={{ projectId: project.id }}
          className="inline-flex"
        >
          <MetaPill className="transition-colors hover:text-base-content">
            {project.name}
          </MetaPill>
        </Link>
      ) : (
        <span data-empty className="text-xs text-fg-subtle">
          —
        </span>
      )}
    </td>
    <td>{results}</td>
    {time}
  </tr>
);

import { BoltIcon, ClockIcon } from "@heroicons/react/24/solid";
import type { Project, TestRun, TestRunSummary } from "@testcraft/types";

import { DashboardRunRow } from "@/features/dashboard/DashboardRunRow";
import {
  ResultsBadgesSkeleton,
  RunMiniBadges,
} from "@/features/testRuns/RunMiniBadges";
import {
  ProgressBarSkeleton,
  RunResultsBar,
} from "@/features/testRuns/RunResultsBar";
import { useIsLoadingVisible } from "@/hooks/useIsLoadingVisible";
import { formatElapsed } from "@/lib/format";

interface ActiveRunTableRowProps {
  run: TestRun;
  project: Project | undefined;
  summary: TestRunSummary | undefined;
}

export const ActiveRunTableRow = ({
  run,
  project,
  summary,
}: ActiveRunTableRowProps) => {
  const total = summary?.total ?? 0;
  const passed = summary?.passed ?? 0;
  const failed = summary?.failed ?? 0;
  const hasResults = total > 0;
  const isSummaryLoading = summary === undefined;
  const isSummarySkeletonVisible = useIsLoadingVisible(isSummaryLoading);

  let resultContent: React.ReactNode = null;
  if (isSummaryLoading) {
    if (isSummarySkeletonVisible) {
      resultContent = (
        <div className="flex items-center gap-2.5">
          <ProgressBarSkeleton />
          <ResultsBadgesSkeleton />
        </div>
      );
    }
  } else if (hasResults) {
    resultContent = (
      <div className="flex items-center gap-2.5">
        <div className="max-w-28 min-w-16 flex-1">
          <RunResultsBar passed={passed} failed={failed} />
        </div>
        <RunMiniBadges passed={passed} failed={failed} emphasize />
      </div>
    );
  } else {
    resultContent = (
      <span className="text-xs whitespace-nowrap text-fg-subtle">
        Waiting for results…
      </span>
    );
  }

  return (
    <DashboardRunRow
      testId="active-run-row"
      run={run}
      project={project}
      badgeClass={
        hasResults
          ? "bg-warning/15 text-warning"
          : "subtle-surface text-fg-muted"
      }
      badgeIcon={
        hasResults ? (
          <BoltIcon className="size-4" />
        ) : (
          <ClockIcon className="size-4" />
        )
      }
      results={resultContent}
      time={
        <td className="text-xs whitespace-nowrap text-fg-muted tabular-nums">
          {formatElapsed(run.created_at)} ago
        </td>
      }
    />
  );
};

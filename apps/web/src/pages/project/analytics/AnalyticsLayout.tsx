import {
  ArrowsRightLeftIcon,
  ArrowTrendingUpIcon,
  ExclamationTriangleIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/solid";
import { getRouteApi, Link, Outlet } from "@tanstack/react-router";

import { SubNav } from "@/components/ui/SubNav";
import { PILL_TAB, PILL_TAB_ACTIVE } from "@/components/ui/subNavStyles";

const routeApi = getRouteApi("/_app/projects/$projectId/analytics");

export const AnalyticsLayout = () => {
  const { projectId } = routeApi.useParams();

  return (
    <div className="pt-1">
      <SubNav label="Analytics views">
        <Link
          to="/projects/$projectId/analytics/trend"
          params={{ projectId }}
          className={PILL_TAB}
          activeProps={{ className: PILL_TAB_ACTIVE }}
        >
          <ArrowTrendingUpIcon className="size-3.5 shrink-0" />
          Trend
        </Link>
        <Link
          to="/projects/$projectId/analytics/flaky"
          params={{ projectId }}
          className={PILL_TAB}
          activeProps={{ className: PILL_TAB_ACTIVE }}
        >
          <ExclamationTriangleIcon className="size-3.5 shrink-0" />
          Flaky Tests
        </Link>
        <Link
          to="/projects/$projectId/analytics/suite"
          params={{ projectId }}
          className={PILL_TAB}
          activeProps={{ className: PILL_TAB_ACTIVE }}
        >
          <Squares2X2Icon className="size-3.5 shrink-0" />
          Suite Breakdown
        </Link>
        <Link
          to="/projects/$projectId/analytics/comparison"
          params={{ projectId }}
          className={PILL_TAB}
          activeProps={{ className: PILL_TAB_ACTIVE }}
        >
          <ArrowsRightLeftIcon className="size-3.5 shrink-0" />
          Run Comparison
        </Link>
      </SubNav>

      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
};

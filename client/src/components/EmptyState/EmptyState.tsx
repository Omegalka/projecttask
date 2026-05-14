import { Empty } from "antd";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState = ({
  title = "No data",
  description = "There is no data to display yet.",
  action,
}: EmptyStateProps) => {
  return (
    <div className="center-state">
      <Empty description={description}>
        {action}
      </Empty>
      <p className="empty-title">{title}</p>
    </div>
  );
};
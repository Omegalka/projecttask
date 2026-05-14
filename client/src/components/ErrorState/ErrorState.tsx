import { Button, Result } from "antd";

interface ErrorStateProps {
  status?: "403" | "404" | "500" | "error";
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  status = "error",
  title = "Something went wrong",
  message = "Please try again later.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <Result
      status={status}
      title={title}
      subTitle={message}
      extra={
        onRetry ? (
          <Button type="primary" onClick={onRetry}>
            Try again
          </Button>
        ) : null
      }
    />
  );
};
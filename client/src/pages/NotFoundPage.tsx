import { Button, Result } from "antd";
import { Link } from "react-router-dom";

export const NotFoundPage = () => {
  return (
    <Result
      status="404"
      title="404"
      subTitle="Page not found"
      extra={
        <Link to="/boards">
          <Button type="primary">Back to Boards</Button>
        </Link>
      }
    />
  );
};
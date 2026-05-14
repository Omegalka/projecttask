import { Spin } from "antd";

export const LoadingScreen = () => {
  return (
    <div className="center-state">
      <Spin size="large" />
    </div>
  );
};
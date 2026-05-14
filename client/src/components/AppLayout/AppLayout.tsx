import { LogoutOutlined } from "@ant-design/icons";
import { Button, Layout, Menu, Typography, message } from "antd";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { useSignOutRequestMutation } from "../../features/auth/api/authApi";
import { signOut } from "../../features/auth/model/authSlice";

const { Header, Content } = Layout;
const { Title } = Typography;

export const AppLayout = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [signOutRequest, { isLoading }] = useSignOutRequestMutation();

  const handleSignOut = async () => {
    try {
      await signOutRequest().unwrap();
      message.success("Signed out successfully");
    } catch {
      message.warning("Signed out locally");
    } finally {
      dispatch(signOut());
      navigate("/sign-in");
    }
  };

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Link to="/boards" className="app-logo">
          <Title level={3}>TaskFlow</Title>
        </Link>

        <Menu
          theme="dark"
          mode="horizontal"
          selectable={false}
          className="app-menu"
          items={[
            {
              key: "boards",
              label: <Link to="/boards">Boards</Link>,
            },
          ]}
        />

        <Button
          icon={<LogoutOutlined />}
          onClick={handleSignOut}
          loading={isLoading}
        >
          Sign Out
        </Button>
      </Header>

      <Content className="app-content">
        <Outlet />
      </Content>
    </Layout>
  );
};
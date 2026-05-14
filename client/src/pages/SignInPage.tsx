import { Button, Card, Form, Input, Typography, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../app/hooks";
import { useSignInMutation } from "../features/auth/api/authApi";
import { setCredentials } from "../features/auth/model/authSlice";

const { Title, Text } = Typography;

interface SignInFormValues {
  email: string;
  password: string;
}

export const SignInPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [signIn, { isLoading }] = useSignInMutation();

  const handleSubmit = async (values: SignInFormValues) => {
    try {
      const response = await signIn(values).unwrap();

      dispatch(
        setCredentials({
          token: response.token,
          user: response.user,
        })
      );

      message.success("Signed in successfully");
      navigate("/boards");
    } catch {
      message.error("Invalid email or password");
    }
  };

  return (
    <main className="auth-page">
      <Card className="auth-card">
        <Title level={2}>Sign In</Title>
        <Text type="secondary">Log in to manage your boards and tasks.</Text>

        <Form layout="vertical" onFinish={handleSubmit} className="auth-form">
          <Form.Item<SignInFormValues>
            label="Email"
            name="email"
            initialValue="alex@gmail.com"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="alex@gmail.com" />
          </Form.Item>

          <Form.Item<SignInFormValues>
            label="Password"
            name="password"
            initialValue="alex-12345"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password placeholder="alex-12345" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={isLoading}>
            Sign In
          </Button>
        </Form>

        <Text>
          Do not have an account? <Link to="/sign-up">Sign Up</Link>
        </Text>
      </Card>
    </main>
  );
};
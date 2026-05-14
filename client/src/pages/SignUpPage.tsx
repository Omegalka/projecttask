import { Button, Card, Form, Input, Typography, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../app/hooks";
import { useSignUpMutation } from "../features/auth/api/authApi";
import { setCredentials } from "../features/auth/model/authSlice";

const { Title, Text } = Typography;

interface SignUpFormValues {
  name: string;
  email: string;
  password: string;
}

export const SignUpPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [signUp, { isLoading }] = useSignUpMutation();

  const handleSubmit = async (values: SignUpFormValues) => {
    try {
      const response = await signUp(values).unwrap();

      dispatch(
        setCredentials({
          token: response.token,
          user: response.user,
        })
      );

      message.success("Account created successfully");
      navigate("/boards");
    } catch {
      message.error("Failed to create account");
    }
  };

  return (
    <main className="auth-page">
      <Card className="auth-card">
        <Title level={2}>Sign Up</Title>
        <Text type="secondary">Create an account to start using TaskFlow.</Text>

        <Form layout="vertical" onFinish={handleSubmit} className="auth-form">
          <Form.Item<SignUpFormValues>
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input placeholder="Alex" />
          </Form.Item>

          <Form.Item<SignUpFormValues>
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="alex@gmail.com" />
          </Form.Item>

          <Form.Item<SignUpFormValues>
            label="Password"
            name="password"
            rules={[
              { required: true, message: "Please enter your password" },
              { min: 6, message: "Password must contain at least 6 characters" },
            ]}
          >
            <Input.Password placeholder="alex-12345" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={isLoading}>
            Sign Up
          </Button>
        </Form>

        <Text>
          Already have an account? <Link to="/sign-in">Sign In</Link>
        </Text>
      </Card>
    </main>
  );
};
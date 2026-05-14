import { Button, Card, Form, Input, Typography, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useCreateBoardMutation } from "../features/boards/api/boardsApi";

const { Title } = Typography;

interface BoardFormValues {
  name: string;
  description: string;
}

export const CreateBoardPage = () => {
  const navigate = useNavigate();
  const [createBoard, { isLoading }] = useCreateBoardMutation();

  const handleSubmit = async (values: BoardFormValues) => {
    try {
      await createBoard(values).unwrap();

      message.success("Board created successfully");
      navigate("/boards");
    } catch {
      message.error("Failed to create board");
    }
  };

  return (
    <Card className="form-card">
      <Title level={2}>Create Board</Title>

      <Form layout="vertical" onFinish={handleSubmit}>
        <Form.Item<BoardFormValues>
          label="Name"
          name="name"
          rules={[
            { required: true, message: "Please enter board name" },
            { min: 3, message: "Name must contain at least 3 characters" },
          ]}
        >
          <Input placeholder="Enter board name" />
        </Form.Item>

        <Form.Item<BoardFormValues>
          label="Description"
          name="description"
          rules={[{ required: true, message: "Please enter description" }]}
        >
          <Input.TextArea rows={5} placeholder="Enter board description" />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={isLoading}>
          Create Board
        </Button>
      </Form>
    </Card>
  );
};
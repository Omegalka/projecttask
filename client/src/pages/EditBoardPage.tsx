import { Button, Card, Form, Input, Typography, message } from "antd";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ErrorState } from "../components/ErrorState/ErrorState";
import { LoadingScreen } from "../components/LoadingScreen/LoadingScreen";
import {
  useGetBoardByIdQuery,
  useUpdateBoardMutation,
} from "../features/boards/api/boardsApi";

const { Title } = Typography;

interface BoardFormValues {
  name: string;
  description: string;
}

export const EditBoardPage = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm<BoardFormValues>();

  const {
    data: board,
    isLoading,
    isError,
    refetch,
  } = useGetBoardByIdQuery(boardId ?? "", {
    skip: !boardId,
  });

  const [updateBoard, { isLoading: isUpdating }] = useUpdateBoardMutation();

  useEffect(() => {
    if (board) {
      form.setFieldsValue({
        name: board.name,
        description: board.description,
      });
    }
  }, [board, form]);

  const handleSubmit = async (values: BoardFormValues) => {
    if (!boardId) {
      return;
    }

    try {
      await updateBoard({
        boardId,
        name: values.name,
        description: values.description,
      }).unwrap();

      message.success("Board updated successfully");
      navigate("/boards");
    } catch {
      message.error("Failed to update board");
    }
  };

  if (!boardId) {
    return (
      <ErrorState
        status="404"
        title="Board not found"
        message="Board ID is missing."
      />
    );
  }

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (isError) {
    return (
      <ErrorState
        status="404"
        title="Cannot load board"
        message="Board was not found or server is unavailable."
        onRetry={refetch}
      />
    );
  }

  return (
    <Card className="form-card">
      <Title level={2}>Edit Board</Title>

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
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

        <Button type="primary" htmlType="submit" loading={isUpdating}>
          Save Changes
        </Button>
      </Form>
    </Card>
  );
};
import {
  Button,
  Card,
  Descriptions,
  Modal,
  Space,
  Tag,
  Typography,
  message,
} from "antd";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { ErrorState } from "../components/ErrorState/ErrorState";
import { LoadingScreen } from "../components/LoadingScreen/LoadingScreen";
import {
  useDeleteTaskMutation,
  useGetTaskByIdQuery,
} from "../features/tasks/api/tasksApi";

const { Title, Paragraph, Text } = Typography;

export const TaskDetailsPage = () => {
  const { boardId, taskId } = useParams<{
    boardId: string;
    taskId: string;
  }>();

  const navigate = useNavigate();

  const {
    data: task,
    isLoading,
    isError,
    refetch,
  } = useGetTaskByIdQuery(taskId ?? "", {
    skip: !taskId,
  });

  const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation();

  const handleDelete = () => {
    if (!taskId || !boardId) {
      return;
    }

    Modal.confirm({
      title: "Delete task",
      content: "Are you sure you want to delete this task?",
      okText: "Delete",
      okButtonProps: {
        danger: true,
      },
      cancelText: "Cancel",
      async onOk() {
        try {
          await deleteTask(taskId).unwrap();
          message.success("Task deleted successfully");
          navigate(`/boards/${boardId}/tasks`);
        } catch {
          message.error("Failed to delete task");
        }
      },
    });
  };

  if (!boardId || !taskId) {
    return (
      <ErrorState
        status="404"
        title="Task not found"
        message="Task or board ID is missing."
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
        title="Cannot load task"
        message="Task was not found or server is unavailable."
        onRetry={refetch}
      />
    );
  }

  if (!task) {
    return (
      <EmptyState
        title="Task is empty"
        description="There is no task data to display."
      />
    );
  }

  return (
    <Card>
      <Space direction="vertical" size="large" className="page">
        <div className="page-header">
          <div>
            <Title level={2}>{task.title}</Title>
            <Text type="secondary">Task ID: {task.id}</Text>
          </div>

          <Space>
            <Link to={`/boards/${boardId}/tasks/${task.id}/edit`}>
              <Button>Edit</Button>
            </Link>

            <Button danger loading={isDeleting} onClick={handleDelete}>
              Delete
            </Button>

            <Link to={`/boards/${boardId}/tasks`}>
              <Button>Back to Board</Button>
            </Link>
          </Space>
        </div>

        <Descriptions bordered column={1}>
          <Descriptions.Item label="Title">{task.title}</Descriptions.Item>

          <Descriptions.Item label="Description">
            <Paragraph>
              {task.description || "No description provided."}
            </Paragraph>
          </Descriptions.Item>

          <Descriptions.Item label="Workflow">
            <Tag>{task.workflow}</Tag>
          </Descriptions.Item>

          <Descriptions.Item label="Board ID">{task.boardId}</Descriptions.Item>

          <Descriptions.Item label="Author ID">
            {task.authorId}
          </Descriptions.Item>

          <Descriptions.Item label="Attachments">
            {task.attachments && task.attachments.length > 0
              ? task.attachments.join(", ")
              : "No attachments"}
          </Descriptions.Item>
        </Descriptions>
      </Space>
    </Card>
  );
};
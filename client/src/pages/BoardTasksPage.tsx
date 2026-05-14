import {
  Button,
  Card,
  Col,
  Modal,
  Row,
  Space,
  Tag,
  Typography,
  message,
} from "antd";
import { Link, useParams } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { ErrorState } from "../components/ErrorState/ErrorState";
import { LoadingScreen } from "../components/LoadingScreen/LoadingScreen";
import {
  useGetTasksByBoardIdQuery,
  useMoveTaskByWorkflowMutation,
  useDeleteTaskMutation,
} from "../features/tasks/api/tasksApi";
import type { Task } from "../features/tasks/model/types";
import {
  WORKFLOW_LIST,
  type Workflow,
} from "../shared/constants/workflows";
import { useGetBoardByIdQuery } from "../features/boards/api/boardsApi";

const { Title, Text, Paragraph } = Typography;

const getNextWorkflow = (currentWorkflow: Workflow): Workflow | null => {
  const currentIndex = WORKFLOW_LIST.indexOf(currentWorkflow);

  if (currentIndex === -1 || currentIndex === WORKFLOW_LIST.length - 1) {
    return null;
  }

  return WORKFLOW_LIST[currentIndex + 1];
};

const getPreviousWorkflow = (currentWorkflow: Workflow): Workflow | null => {
  const currentIndex = WORKFLOW_LIST.indexOf(currentWorkflow);

  if (currentIndex <= 0) {
    return null;
  }

  return WORKFLOW_LIST[currentIndex - 1];
};

export const BoardTasksPage = () => {
  const { boardId } = useParams<{ boardId: string }>();

  const { data: board } = useGetBoardByIdQuery(boardId ?? "", {
    skip: !boardId,
  });

  const {
    data: tasks = [],
    isLoading,
    isError,
    refetch,
  } = useGetTasksByBoardIdQuery(boardId ?? "");

  const [moveTaskByWorkflow, { isLoading: isMoving }] =
    useMoveTaskByWorkflowMutation();

  const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation();

  const handleMoveTask = async (task: Task, workflow: Workflow) => {
    try {
      await moveTaskByWorkflow({
        taskId: task.id,
        workflow,
      }).unwrap();

      message.success("Task moved successfully");
    } catch {
      message.error("Failed to move task");
    }
  };

  const handleDeleteTask = (taskId: string) => {
    Modal.confirm({
      title: "Delete task",
      content: "Are you sure you want to delete this task?",
      okText: "Delete",
      cancelText: "Cancel",
      okButtonProps: {
        danger: true,
      },
      async onOk() {
        try {
          await deleteTask(taskId).unwrap();
          message.success("Task deleted successfully");
        } catch {
          message.error("Failed to delete task");
        }
      },
    });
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
        title="Cannot load tasks"
        message="Please check if the server is running or try again later."
        onRetry={refetch}
      />
    );
  }

  const hasTasks = tasks.length > 0;

  return (
    <Space direction="vertical" size="large" className="page">
      <div className="page-header">
        <div>
          <Title level={2}>{board?.name || `Board #${boardId}`}</Title>
          <Text type="secondary">
            {board?.description || "Tasks grouped by workflow status."}
          </Text>
        </div>

        <Link to={`/boards/${boardId}/tasks/create`}>
          <Button type="primary">Create Task</Button>
        </Link>
      </div>

      {!hasTasks ? (
        <EmptyState
          title="No tasks"
          description="There are no tasks in this board yet."
          action={
            <Link to={`/boards/${boardId}/tasks/create`}>
              <Button type="primary">Create first task</Button>
            </Link>
          }
        />
      ) : (
        <Row gutter={[16, 16]}>
          {WORKFLOW_LIST.map((workflow) => {
            const columnTasks = tasks.filter(
              (task) => task.workflow === workflow
            );

            return (
              <Col xs={24} md={8} key={workflow}>
                <Card
                  title={
                    <Space>
                      <span>{workflow}</span>
                      <Tag>{columnTasks.length}</Tag>
                    </Space>
                  }
                  className="task-column"
                >
                  <Space direction="vertical" size="middle" className="page">
                    {columnTasks.length === 0 ? (
                      <Text type="secondary">No tasks in this status</Text>
                    ) : (
                      columnTasks.map((task) => {
                        const previousWorkflow = getPreviousWorkflow(
                          task.workflow
                        );
                        const nextWorkflow = getNextWorkflow(task.workflow);

                        return (
                          <Card
                            key={task.id}
                            size="small"
                            title={task.title}
                            className="task-card"
                          >
                            <Paragraph ellipsis={{ rows: 2 }}>
                              {task.description || "No description"}
                            </Paragraph>

                            <Space wrap>
                              <Link to={`/boards/${boardId}/tasks/${task.id}`}>
                                <Button size="small">View</Button>
                              </Link>

                              <Link
                                to={`/boards/${boardId}/tasks/${task.id}/edit`}
                              >
                                <Button size="small">Edit</Button>
                              </Link>

                              {previousWorkflow && (
                                <Button
                                  size="small"
                                  disabled={isMoving}
                                  onClick={() =>
                                    handleMoveTask(task, previousWorkflow)
                                  }
                                >
                                  ←
                                </Button>
                              )}

                              {nextWorkflow && (
                                <Button
                                  size="small"
                                  disabled={isMoving}
                                  onClick={() =>
                                    handleMoveTask(task, nextWorkflow)
                                  }
                                >
                                  →
                                </Button>
                              )}

                              <Button
                                size="small"
                                danger
                                disabled={isDeleting}
                                onClick={() => handleDeleteTask(task.id)}
                              >
                                Delete
                              </Button>
                            </Space>
                          </Card>
                        );
                      })
                    )}
                  </Space>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}
    </Space>
  );
};
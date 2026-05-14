import { Button, Card, Col, Modal, Row, Space, Typography, message } from "antd";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { ErrorState } from "../components/ErrorState/ErrorState";
import { LoadingScreen } from "../components/LoadingScreen/LoadingScreen";
import {
  useDeleteBoardMutation,
  useGetBoardsQuery,
} from "../features/boards/api/boardsApi";

const { Title, Text, Paragraph } = Typography;

export const BoardsPage = () => {
  const {
    data: boards = [],
    isLoading,
    isError,
    refetch,
  } = useGetBoardsQuery();

  const [deleteBoard, { isLoading: isDeleting }] = useDeleteBoardMutation();

  const handleDeleteBoard = (boardId: string) => {
    Modal.confirm({
      title: "Delete board",
      content:
        "Are you sure you want to delete this board? All related tasks will also be deleted.",
      okText: "Delete",
      cancelText: "Cancel",
      okButtonProps: {
        danger: true,
      },
      async onOk() {
        try {
          await deleteBoard(boardId).unwrap();
          message.success("Board deleted successfully");
        } catch {
          message.error("Failed to delete board");
        }
      },
    });
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Cannot load boards"
        message="Please check if the server is running or try again later."
        onRetry={refetch}
      />
    );
  }

  return (
    <Space direction="vertical" size="large" className="page">
      <div className="page-header">
        <div>
          <Title level={2}>Boards</Title>
          <Text type="secondary">Select a board to manage its tasks.</Text>
        </div>

        <Link to="/boards/create">
          <Button type="primary">Create Board</Button>
        </Link>
      </div>

      {boards.length === 0 ? (
        <EmptyState
          title="No boards"
          description="There are no boards yet."
          action={
            <Link to="/boards/create">
              <Button type="primary">Create first board</Button>
            </Link>
          }
        />
      ) : (
        <Row gutter={[16, 16]}>
          {boards.map((board) => (
            <Col xs={24} sm={12} lg={8} key={board.id}>
              <Card
                title={board.name}
                actions={[
                  <Link to={`/boards/${board.id}/tasks`} key="open">
                    Open tasks
                  </Link>,
                  <Link to={`/boards/${board.id}/edit`} key="edit">
                    Edit
                  </Link>,
                  <Button
                    key="delete"
                    type="link"
                    danger
                    loading={isDeleting}
                    onClick={() => handleDeleteBoard(board.id)}
                  >
                    Delete
                  </Button>,
                ]}
              >
                <Paragraph type="secondary">
                  {board.description || "No description"}
                </Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Space>
  );
};
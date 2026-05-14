import { Button, Card, Form, Input, Select, Typography, message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { useCreateTaskMutation } from "../features/tasks/api/tasksApi";
import type { Workflow } from "../shared/constants/workflows";
import { WORKFLOW_LIST, WORKFLOWS } from "../shared/constants/workflows";
import { ErrorState } from "../components/ErrorState/ErrorState";

const { Title } = Typography;

interface TaskFormValues {
  title: string;
  description: string;
  workflow: Workflow;
}

export const CreateTaskPage = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const navigate = useNavigate();

  const [createTask, { isLoading }] = useCreateTaskMutation();

  const handleSubmit = async (values: TaskFormValues) => {
    if (!boardId) {
      return;
    }

    try {
      await createTask({
        title: values.title,
        description: values.description,
        workflow: values.workflow,
        boardId,
      }).unwrap();

      message.success("Task created successfully");
      navigate(`/boards/${boardId}/tasks`);
    } catch {
      message.error("Failed to create task");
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

  return (
    <Card className="form-card">
      <Title level={2}>Create Task</Title>

      <Form
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          workflow: WORKFLOWS.TODO,
        }}
      >
        <Form.Item<TaskFormValues>
          label="Title"
          name="title"
          rules={[
            { required: true, message: "Please enter task title" },
            { min: 3, message: "Title must contain at least 3 characters" },
          ]}
        >
          <Input placeholder="Enter task title" />
        </Form.Item>

        <Form.Item<TaskFormValues>
          label="Description"
          name="description"
          rules={[
            { required: true, message: "Please enter task description" },
          ]}
        >
          <Input.TextArea rows={5} placeholder="Enter task description" />
        </Form.Item>

        <Form.Item<TaskFormValues>
          label="Workflow"
          name="workflow"
          rules={[{ required: true, message: "Please select workflow" }]}
        >
          <Select
            options={WORKFLOW_LIST.map((workflow) => ({
              value: workflow,
              label: workflow,
            }))}
          />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={isLoading}>
          Create Task
        </Button>
      </Form>
    </Card>
  );
};
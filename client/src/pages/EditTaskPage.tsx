import { Button, Card, Form, Input, Select, Typography, message } from "antd";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ErrorState } from "../components/ErrorState/ErrorState";
import { LoadingScreen } from "../components/LoadingScreen/LoadingScreen";
import {
  useGetTaskByIdQuery,
  useUpdateTaskMutation,
} from "../features/tasks/api/tasksApi";
import type { Workflow } from "../shared/constants/workflows";
import { WORKFLOW_LIST } from "../shared/constants/workflows";

const { Title } = Typography;

interface TaskFormValues {
  title: string;
  description: string;
  workflow: Workflow;
}

export const EditTaskPage = () => {
  const { boardId, taskId } = useParams<{
    boardId: string;
    taskId: string;
  }>();

  const navigate = useNavigate();
  const [form] = Form.useForm<TaskFormValues>();

  const {
    data: task,
    isLoading,
    isError,
    refetch,
  } = useGetTaskByIdQuery(taskId ?? "", {
    skip: !taskId,
  });

  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();

  useEffect(() => {
    if (task) {
      form.setFieldsValue({
        title: task.title,
        description: task.description,
        workflow: task.workflow,
      });
    }
  }, [task, form]);

  const handleSubmit = async (values: TaskFormValues) => {
    if (!taskId || !boardId) {
      return;
    }

    try {
      await updateTask({
        taskId,
        title: values.title,
        description: values.description,
        workflow: values.workflow,
      }).unwrap();

      message.success("Task updated successfully");
      navigate(`/boards/${boardId}/tasks/${taskId}`);
    } catch {
      message.error("Failed to update task");
    }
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

  return (
    <Card className="form-card">
      <Title level={2}>Edit Task</Title>

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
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

        <Button type="primary" htmlType="submit" loading={isUpdating}>
          Save Changes
        </Button>
      </Form>
    </Card>
  );
};
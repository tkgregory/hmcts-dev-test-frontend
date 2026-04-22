export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'IN_PROGRESS' | 'COMPLETED';
  dueDateTime: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  status: 'IN_PROGRESS' | 'COMPLETED';
  dueDateTime: string;
}

export interface UpdateStatusRequest {
  status: 'IN_PROGRESS' | 'COMPLETED';
}
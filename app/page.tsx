'use client';

import { useState, useEffect } from 'react';
import { Task, CreateTaskRequest } from './types';
import { CreateTaskModal } from './CreateTaskModal';
import { TaskCard } from './TaskCard';

const API_BASE = 'http://localhost:8080';

async function getTasks() {
  const response = await fetch(`${API_BASE}/tasks`);
  if (!response.ok) throw new Error(`${response.status}`);
  return response.json() as Promise<Task[]>;
}

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const refreshTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
    }
  };

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
        setLoadError(false);
      } catch (err) {
        console.error('Failed to fetch tasks:', err);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    void loadTasks();
  }, []);

  const createTask = async (taskData: CreateTaskRequest) => {
    try {
      const response = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      if (!response.ok) throw new Error(`${response.status}`);
      setActionError(null);
      void refreshTasks();
      setShowCreateModal(false);
    } catch (err) {
      console.error('Failed to create task:', err);
      setActionError('Failed to create task. Please try again.');
    }
  };

  const updateTaskStatus = async (id: number, status: 'IN_PROGRESS' | 'COMPLETED') => {
    try {
      const response = await fetch(`${API_BASE}/tasks/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error(`${response.status}`);
      setActionError(null);
      void refreshTasks();
    } catch (err) {
      console.error('Failed to update task:', err);
      setActionError('Failed to update task status. Please try again.');
    }
  };

  const deleteTask = async (id: number) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      const response = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error(`${response.status}`);
      setActionError(null);
      void refreshTasks();
    } catch (err) {
      console.error('Failed to delete task:', err);
      setActionError('Failed to delete task. Please try again.');
    }
  };

  if (loadError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-error">Failed to load tasks. Please try again later.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        {actionError && (
          <div role="alert" className="alert alert-error mb-6">
            <span>{actionError}</span>
          </div>
        )}

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-base-content">Task Management</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            Create Task
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onStatusChange={updateTaskStatus}
            />
          ))}
        </div>

        {tasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-base-content/50">No tasks found. Create your first task!</p>
          </div>
        )}

        {showCreateModal && (
          <CreateTaskModal
            onSubmit={createTask}
            onCancel={() => setShowCreateModal(false)}
          />
        )}
      </div>
    </div>
  );
}

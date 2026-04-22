'use client';

import { Task } from './types';

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: 'IN_PROGRESS' | 'COMPLETED') => void;
}

export function TaskCard({ task, onDelete, onStatusChange }: TaskCardProps) {
  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body p-5">
        <div className="flex justify-between items-start mb-3">
          <h2 className="card-title text-lg flex-1">{task.title}</h2>
          <button
            className="btn btn-ghost btn-xs"
            onClick={() => onDelete(task.id)}
            title="Delete task"
          >
            ✕
          </button>
        </div>
        <p className="text-sm text-base-content/70 mb-4">{task.description}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs text-base-content/50">
            Due: {new Date(task.dueDateTime).toLocaleDateString()}
          </span>
        </div>
        <div className="flex gap-2 items-center">
          <select
            className="select select-bordered select-sm flex-1"
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as 'IN_PROGRESS' | 'COMPLETED')}
          >
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
      </div>
    </div>
  );
}

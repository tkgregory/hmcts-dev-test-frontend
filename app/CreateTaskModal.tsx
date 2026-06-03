'use client';

import { useState } from 'react';
import { CreateTaskRequest } from './types';

interface CreateTaskModalProps {
  onSubmit: (data: CreateTaskRequest) => void;
  onCancel: () => void;
}

export function CreateTaskModal({ onSubmit, onCancel }: CreateTaskModalProps) {
  const [formData, setFormData] = useState<CreateTaskRequest>({
    title: '',
    description: '',
    status: 'IN_PROGRESS',
    dueDateTime: '',
  });

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box w-full max-w-md">
        <h3 className="font-bold text-xl mb-6">Create New Task</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label pb-2">
              <span className="label-text font-semibold">Title</span>
            </label>
            <input
              type="text"
              placeholder="Enter task title"
              className="input input-bordered w-full"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div className="form-control">
            <label className="label pb-2">
              <span className="label-text font-semibold">Description</span>
            </label>
            <textarea
              placeholder="Enter task description (optional)"
              className="textarea textarea-bordered w-full h-24"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label pb-2">
                <span className="label-text font-semibold">Status</span>
              </label>
              <select
                className="select select-bordered"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as 'IN_PROGRESS' | 'COMPLETED' })}
              >
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
            <div className="form-control">
              <label className="label pb-2">
                <span className="label-text font-semibold">Due Date</span>
              </label>
              <input
                type="datetime-local"
                className="input input-bordered"
                value={formData.dueDateTime}
                onChange={(e) => setFormData({ ...formData, dueDateTime: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="modal-action mt-8 pt-4">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

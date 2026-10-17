'use client';

import React, { useState, useEffect } from 'react';
import { farmRepository } from '@/lib/db/repository';
import { Task, TaskStatus, TaskPriority } from '@/lib/types';
import { getSeverityBadgeClass } from '@/lib/utils';
import CreateTaskModal from '@/components/tasks/CreateTaskModal';
import {
  CheckSquare,
  Plus,
  Calendar,
  User,
  ArrowRight,
  Clock,
  CheckCircle2,
  Trash2,
  Filter,
} from 'lucide-react';

const COLUMNS: { status: TaskStatus; label: string; color: string }[] = [
  { status: 'TODO', label: 'To Do / Scheduled', color: 'border-slate-700 bg-slate-900/40 text-slate-300' },
  { status: 'IN_PROGRESS', label: 'In Progress', color: 'border-cyan-500/30 bg-cyan-950/20 text-cyan-300' },
  { status: 'COMPLETED', label: 'Completed', color: 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300' },
  { status: 'CANCELLED', label: 'Cancelled / Archived', color: 'border-rose-500/30 bg-rose-950/20 text-rose-400' },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');

  const loadData = async () => {
    const list = await farmRepository.getTasks();
    setTasks(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    await farmRepository.updateTaskStatus(taskId, newStatus);
    await loadData();
  };

  const handleDelete = async (taskId: string) => {
    await farmRepository.deleteTask(taskId);
    await loadData();
  };

  const filteredTasks = tasks.filter(
    (t) => priorityFilter === 'ALL' || t.priority === priorityFilter
  );

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/8">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              FIELD OPERATIONS
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Agronomy Task Board & Kanban Workflow
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Assign field scouting, sprayer logistics, soil sampling, and equipment maintenance
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02] self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Task</span>
        </button>
      </div>

      {/* Priority Filters */}
      <div className="flex items-center gap-2 text-xs font-mono">
        <Filter className="w-4 h-4 text-slate-400" />
        <span className="text-slate-400 uppercase text-[11px]">Priority:</span>
        {['ALL', 'LOW', 'MEDIUM', 'HIGH', 'URGENT'].map((p) => (
          <button
            key={p}
            onClick={() => setPriorityFilter(p)}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
              priorityFilter === p
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-white/6'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Modern Kanban Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {COLUMNS.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.status === col.status);
          return (
            <div
              key={col.status}
              className="flex flex-col rounded-2xl bg-[#111827]/70 backdrop-blur-md border border-white/8 overflow-hidden min-h-[500px]"
            >
              {/* Column Header */}
              <div className={`p-3.5 border-b font-mono text-xs font-bold flex items-center justify-between ${col.color}`}>
                <span>{col.label}</span>
                <span className="px-2 py-0.5 rounded-full bg-black/40 text-[11px]">
                  {colTasks.length}
                </span>
              </div>

              {/* Tasks List */}
              <div className="p-3 space-y-3 flex-1 overflow-y-auto">
                {colTasks.length === 0 ? (
                  <div className="h-32 flex items-center justify-center text-xs text-slate-600 font-mono">
                    No active tasks
                  </div>
                ) : (
                  colTasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 rounded-xl bg-slate-900/90 border border-white/6 hover:border-white/20 transition-all space-y-2.5 group shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-bold ${getSeverityBadgeClass(
                            task.priority
                          )}`}
                        >
                          {task.priority}
                        </span>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-rose-400 transition-all"
                          title="Delete task"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <h4 className="text-sm font-bold text-white leading-snug">{task.title}</h4>

                      {task.description && (
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {task.description}
                        </p>
                      )}

                      <div className="pt-2 border-t border-white/6 space-y-1 text-[11px] text-slate-400">
                        {task.fieldName && (
                          <div className="text-emerald-400 font-mono font-medium truncate">
                            📍 {task.fieldName}
                          </div>
                        )}
                        <div className="flex items-center justify-between text-slate-500 font-mono">
                          <span>Due: {task.dueDate}</span>
                          <span>{task.assignedTo?.split(' ')[0]}</span>
                        </div>
                      </div>

                      {/* Quick Move Status Buttons */}
                      <div className="pt-2 flex items-center justify-between gap-1">
                        {col.status !== 'TODO' && (
                          <button
                            onClick={() => handleStatusChange(task.id, 'TODO')}
                            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 transition-colors"
                          >
                            ← To Do
                          </button>
                        )}
                        {col.status !== 'IN_PROGRESS' && (
                          <button
                            onClick={() => handleStatusChange(task.id, 'IN_PROGRESS')}
                            className="px-2 py-1 rounded bg-cyan-950 hover:bg-cyan-900 text-cyan-300 text-[10px] transition-colors"
                          >
                            In Progress
                          </button>
                        )}
                        {col.status !== 'COMPLETED' && (
                          <button
                            onClick={() => handleStatusChange(task.id, 'COMPLETED')}
                            className="px-2 py-1 rounded bg-emerald-950 hover:bg-emerald-900 text-emerald-300 text-[10px] transition-colors ml-auto"
                          >
                            Complete ✓
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <CreateTaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={() => loadData()}
      />
    </div>
  );
}

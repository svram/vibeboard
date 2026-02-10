"use client";

import { Droppable } from "@hello-pangea/dnd";
import { Task, TaskStatus, Label, Priority, KanbanColumn as KanbanColumnType } from "@/types";
import { TaskCard } from "./TaskCard";
import { AddTaskForm } from "./AddTaskForm";

interface KanbanColumnProps {
  column: KanbanColumnType;
  tasks: Task[];
  labels: Label[];
  onAddTask: (
    title: string,
    status: TaskStatus,
    description?: string,
    priority?: Priority,
    labelIds?: string[]
  ) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onCreateLabel: (name: string, color: string) => void;
}

const dotColors: Record<TaskStatus, string> = {
  "todo": "bg-accent",
  "in-progress": "bg-column-in-progress",
  "completed": "bg-column-completed",
};

export function KanbanColumn({
  column,
  tasks,
  labels,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onCreateLabel,
}: KanbanColumnProps) {
  return (
    <div className="flex flex-col w-[280px] shrink-0 bg-surface rounded-xl border border-border-default">
      <div className="flex items-center gap-2.5 px-4 py-3">
        <div className={`w-2 h-2 rounded-full ${dotColors[column.id]}`} />
        <h2 className="text-[13px] font-semibold text-text-secondary uppercase tracking-wider">
          {column.title}
        </h2>
        <span className="ml-auto text-[11px] font-mono text-text-muted bg-bg px-2 py-0.5 rounded-md">
          {tasks.length}
        </span>
      </div>
      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 overflow-y-auto px-2.5 pb-2 min-h-[120px] transition-colors duration-200 ${
              snapshot.isDraggingOver ? "drop-active mx-1" : ""
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                labels={labels}
                onUpdate={onUpdateTask}
                onDelete={onDeleteTask}
                onCreateLabel={onCreateLabel}
              />
            ))}
            {provided.placeholder}
            {tasks.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex items-center justify-center h-24 text-[13px] text-text-muted opacity-40">
                Drop tasks here
              </div>
            )}
          </div>
        )}
      </Droppable>
      <div className="px-2.5 pb-2.5">
        <AddTaskForm
          status={column.id}
          labels={labels}
          onAdd={onAddTask}
          onCreateLabel={onCreateLabel}
        />
      </div>
    </div>
  );
}

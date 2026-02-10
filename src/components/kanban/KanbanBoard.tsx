"use client";

import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { TaskStatus, Label } from "@/types";
import { useKanbanBoard } from "@/hooks/useKanbanBoard";
import { COLUMNS } from "@/lib/constants";
import { KanbanColumn } from "./KanbanColumn";

interface KanbanBoardProps {
  labels: Label[];
  onCreateLabel: (name: string, color: string) => void;
  onTaskCompleted?: (taskId: string) => void;
}

export function KanbanBoard({ labels, onCreateLabel, onTaskCompleted }: KanbanBoardProps) {
  const { tasks, addTask, updateTask, deleteTask, moveTask, reorderTasks, isHydrated } =
    useKanbanBoard();

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    if (source.droppableId === destination.droppableId) {
      reorderTasks(
        source.droppableId as TaskStatus,
        source.index,
        destination.index
      );
    } else {
      const fromStatus = source.droppableId as TaskStatus;
      const toStatus = destination.droppableId as TaskStatus;
      moveTask(draggableId, toStatus, destination.index);

      if (toStatus === "completed" && fromStatus !== "completed" && onTaskCompleted) {
        onTaskCompleted(draggableId);
      }
    }
  };

  if (!isHydrated) {
    return (
      <div className="flex gap-5 flex-1 min-h-0 p-5 overflow-x-auto">
        {COLUMNS.map((col) => (
          <div
            key={col.id}
            className="w-[280px] shrink-0 bg-surface rounded-xl animate-pulse h-64"
          />
        ))}
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="stagger flex gap-5 flex-1 min-h-0 p-5 overflow-x-auto">
        {COLUMNS.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            tasks={tasks
              .filter((t) => t.status === column.id)
              .sort((a, b) => a.order - b.order)}
            labels={labels}
            onAddTask={addTask}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
            onCreateLabel={onCreateLabel}
          />
        ))}
      </div>
    </DragDropContext>
  );
}

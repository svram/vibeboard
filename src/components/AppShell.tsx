"use client";

import { useState, useCallback } from "react";
import { useTheme } from "next-themes";
import { Header } from "./Header";
import { KanbanBoard } from "./kanban/KanbanBoard";
import { SidePanel } from "./sidebar/SidePanel";
import { CommandPalette } from "./command/CommandPalette";
import { GameModal } from "./game/GameModal";
import { useTodos } from "@/hooks/useTodos";
import { useNotes } from "@/hooks/useNotes";
import { useLabels } from "@/hooks/useLabels";
import { useActivityStats } from "@/hooks/useActivityStats";
import { useCommandPalette } from "@/hooks/useCommandPalette";
import { useKanbanBoard } from "@/hooks/useKanbanBoard";

export function AppShell() {
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [isGameOpen, setIsGameOpen] = useState(false);
  const { todos, addTodo, toggleTodo, updateTodo, deleteTodo } = useTodos();
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  const { labels, addLabel } = useLabels();
  const { weekData, todayCount, allTime, streak, maxDay, recordCompletion } =
    useActivityStats();
  const { tasks } = useKanbanBoard();
  const { setTheme, theme } = useTheme();

  const handleToggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  const commandPalette = useCommandPalette({
    tasks,
    todos,
    notes,
    onAddTask: () => {
      // Focus is on the board — user can use the add task form
    },
    onAddTodo: () => {
      setIsPanelOpen(true);
    },
    onAddNote: () => {
      setIsPanelOpen(true);
    },
    onToggleTheme: handleToggleTheme,
  });

  return (
    <div className="grain h-screen flex flex-col bg-bg">
      <Header
        isPanelOpen={isPanelOpen}
        onTogglePanel={() => setIsPanelOpen(!isPanelOpen)}
        onOpenCommandPalette={commandPalette.open}
        onOpenGame={() => setIsGameOpen(true)}
      />
      <div className="flex flex-1 min-h-0">
        <KanbanBoard
          labels={labels}
          onCreateLabel={addLabel}
          onTaskCompleted={recordCompletion}
        />
        <SidePanel
          isOpen={isPanelOpen}
          todos={todos}
          notes={notes}
          onAddTodo={addTodo}
          onToggleTodo={toggleTodo}
          onUpdateTodo={updateTodo}
          onDeleteTodo={deleteTodo}
          onAddNote={addNote}
          onUpdateNote={updateNote}
          onDeleteNote={deleteNote}
          stats={{ weekData, todayCount, allTime, streak, maxDay }}
        />
      </div>
      <CommandPalette
        isOpen={commandPalette.isOpen}
        query={commandPalette.query}
        results={commandPalette.results}
        selectedIndex={commandPalette.selectedIndex}
        onQueryChange={commandPalette.setQuery}
        onClose={commandPalette.close}
        onNavigateUp={commandPalette.navigateUp}
        onNavigateDown={commandPalette.navigateDown}
        onExecute={commandPalette.executeSelected}
        onSetSelectedIndex={commandPalette.setSelectedIndex}
      />
      <GameModal
        isOpen={isGameOpen}
        onClose={() => setIsGameOpen(false)}
      />
    </div>
  );
}

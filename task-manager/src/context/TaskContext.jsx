import { createContext, useState, useCallback } from "react";

// Create Context
export const TaskContext = createContext();

// Context Provider
export const TaskProvider = ({ children }) => {

  // Initial sample tasks
  const [tasks, setTasks] = useState([
    {
      id: "1",
      title: "Learn React",
      description: "Understand React components and hooks",
      completed: false
    },
    {
      id: "2",
      title: "Build Task Manager",
      description: "Create a task management application",
      completed: true
    },
    {
      id: "3",
      title: "Learn Context API",
      description: "Manage global state using Context API",
      completed: false
    }
  ]);

  // Add Task
  const addTask = useCallback((task) => {
    setTasks((prevTasks) => [...prevTasks, task]);
  }, []);

  // Toggle Task
  const toggleTask = useCallback((id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }, []);

  // Delete Task
  const deleteTask = useCallback((id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  }, []);

  // Update Task
  const updateTask = useCallback((id, updatedData) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, ...updatedData }
          : task
      )
    );
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        updateTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
import { useEffect, useState } from 'react';

import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilter from './components/TaskFilter';

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from './services/taskService';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(
    localStorage.getItem('taskFilter') || 'all'
  );
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [taskToDelete, setTaskToDelete] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    localStorage.setItem('taskFilter', filter);
  }, [filter]);

  const loadTasks = async () => {
    setLoading(true);

    const data = await getTasks();

    setTasks(data);
    setLoading(false);
  };

  const addTask = async (title) => {
    const newTask = await createTask(title);

    setTasks([...tasks, newTask]);
  };

  const toggleTask = async (id) => {
    const taskToUpdate = tasks.find(
      (task) => task._id === id
    );

    const updatedTask = await updateTask(id, {
      completed: !taskToUpdate.completed
    });

    setTasks(
      tasks.map((task) =>
        task._id === id ? updatedTask : task
      )
    );
  };

  const editTask = async (id, title) => {
    const updatedTask = await updateTask(id, {
      title
    });

    setTasks(
      tasks.map((task) =>
        task._id === id ? updatedTask : task
      )
    );
  };

  const requestDeleteTask = (id) => {
    setTaskToDelete(id);
  };

  const confirmDeleteTask = async () => {
    await deleteTask(taskToDelete);

    setTasks(
      tasks.filter((task) => task._id !== taskToDelete)
    );

    setTaskToDelete(null);
  };

  const cancelDeleteTask = () => {
    setTaskToDelete(null);
  };

  const clearCompleted = async () => {
    const completedTasks = tasks.filter(
      (task) => task.completed
    );

    for (const task of completedTasks) {
      await deleteTask(task._id);
    }

    setTasks(
      tasks.filter((task) => !task.completed)
    );
  };

  const filteredTasks = tasks.filter((task) => {
  const matchesFilter =
    filter === 'active'
      ? !task.completed
      : filter === 'completed'
        ? task.completed
        : true;

  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  return matchesFilter && matchesSearch;
});

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  return (
    <main className="app">
      <section className="task-card">
        <h1>Full Stack Task Manager</h1>

        <p className="subtitle">
          Manage your tasks with React,
          Node.js, Express and MongoDB.
        </p>

        <TaskForm onAddTask={addTask} />

        <TaskFilter
          currentFilter={filter}
          onChangeFilter={setFilter}
        />

        <input
        className='search-input'
        type ="text"
        placeholder='Search tasks...'
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        />


        <p className="task-counter">
          Pending tasks: {pendingTasks}
        </p>
        <div className="stats">
          <div className="stat-box">
            <h3>{tasks.length}</h3>
            <p>Total</p>
          </div>
        
        <div className="stat-box">
          <h3>{pendingTasks}</h3>
          <p>Pending</p>
        </div>

        <div className="stat-box">
          <h3>{tasks.filter(task => task.completed).length}</h3>
          <p>Completed</p>
        </div>
        </div>

        <button
          className="clear-btn"
          onClick={clearCompleted}
        >
          Clear Completed
        </button>

        {loading ? (
          <div className="loading">
            Loading tasks...
          </div>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggleTask={toggleTask}
            onDeleteTask={requestDeleteTask}
            onUpdateTask={editTask}
          />
        )}
      </section>

      <footer className="footer">
        <p>© 2026 Óscar Díaz Valero Castro</p>

        <p>
          Built with React, Node.js, Express and MongoDB
        </p>

        <a
          href="https://github.com/oscardvc1-ai/fullstack-task-manager"
          target="_blank"
          rel="noreferrer"
        >
          GitHub Repository
        </a>
      </footer>

      {taskToDelete && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Delete task?</h2>

            <p>
              This action cannot be undone.
            </p>

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={cancelDeleteTask}
              >
                Cancel
              </button>

              <button
                className="confirm-btn"
                onClick={confirmDeleteTask}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
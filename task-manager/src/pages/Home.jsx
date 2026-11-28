import { useState, useContext, useEffect } from 'react';

import { TaskContext } from '../context/TaskContext';
import TaskSummary from '../components/TaskSummary';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';

function Home() {

  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  // Access Context API
  const { tasks, clearCompleted } = useContext(TaskContext);

  // Calculate pending tasks
  const pendingCount = tasks.filter(
    task => !task.completed
  ).length;

  // Update browser tab title
  useEffect(() => {
    document.title = `Tasks (${pendingCount} pending)`;
  }, [pendingCount]);

  return (
    <div className="home-container">

      <h1>My Tasks</h1>

      <TaskSummary />

      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />

      <button onClick={clearCompleted}>
        Clear Completed
      </button>

      <TaskList
        filter={filter}
        search={search}
      />

    </div>
  );
}

export default Home;
import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

function TaskSummary() {
  const { tasks } = useContext(TaskContext);

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  return (
    <div className="summary">
      <div>
        <h3>Total Tasks</h3>
        <p>{total}</p>
      </div>

      <div>
        <h3>Completed</h3>
        <p>{completed}</p>
      </div>

      <div>
        <h3>Pending</h3>
        <p>{pending}</p>
      </div>
    </div>
  );
}

export default TaskSummary;
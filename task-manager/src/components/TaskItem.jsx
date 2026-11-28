import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <div className="task-item">

      <div>
        <h3>{task.title}</h3>

        <p>{task.description}</p>

        <span>
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>

      <div>
        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? 'Undo' : 'Complete'}
        </button>

        <Link to={`/task/${task.id}`}>View</Link>

        <button onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>

    </div>
  );
}

export default TaskItem;
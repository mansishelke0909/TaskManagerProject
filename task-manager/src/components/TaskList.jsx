import { useContext, useMemo } from 'react';
import { TaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';

function TaskList({ filter, search }) {

  const { tasks } = useContext(TaskContext);

  const filteredTasks = useMemo(() => {

    return tasks.filter(task => {

      const matchesStatus =
        filter === 'All' ||
        (filter === 'Active' && !task.completed) ||
        (filter === 'Completed' && task.completed);

      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesStatus && matchesSearch;

    });

  }, [tasks, filter, search]);

  return (
    <div className="task-list">

      {filteredTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        filteredTasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))
      )}

    </div>
  );
}

export default TaskList;
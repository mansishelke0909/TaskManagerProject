import { useState, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

function TaskDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { tasks, updateTask, deleteTask } = useContext(TaskContext);

  // Find selected task
  const task = tasks.find(task => task.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  // Handle task not found
  if (!task) {
    return (
      <div className="details-container">
        <h2>Task not found!</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  // Enable edit mode
  const handleEdit = () => {
    setTitle(task.title);
    setDescription(task.description);
    setError('');
    setIsEditing(true);
  };

  // Save updated task
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Task title is required!');
      return;
    }

    updateTask(id, {
      title: title.trim(),
      description: description.trim()
    });

    setIsEditing(false);
  };

  // Delete selected task
  const handleDelete = () => {
    deleteTask(id);
    navigate('/');
  };

  return (
    <div className="details-container">

      <h1>Task Details</h1>

      {isEditing ? (

        <form onSubmit={handleUpdate}>

          <label>Task Title</label>

          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError('');
            }}
          />

          <label>Description</label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Save Changes</button>

          <button
            type="button"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </button>

        </form>

      ) : (

        <div>

          <h2>{task.title}</h2>

          <p>{task.description}</p>

          <p>
            Status: {task.completed ? 'Completed' : 'Pending'}
          </p>

          <button onClick={handleEdit}>
            Edit Task
          </button>

          <button onClick={handleDelete}>
            Delete Task
          </button>

        </div>

      )}

      <br />

      <Link to="/">Back to Home</Link>

    </div>
  );
}

export default TaskDetails;
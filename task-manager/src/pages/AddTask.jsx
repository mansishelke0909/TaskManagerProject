import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';

function AddTask() {

  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate title
    if (!title.trim()) {
      setError('Task title is required!');
      return;
    }

    // Create new task
    const newTask = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      completed: false
    };

    // Add task to Context API
    addTask(newTask);

    // Navigate to Home
    navigate('/');
  };

  return (
    <div className="form-container">

      <h1>Add New Task</h1>

      <form onSubmit={handleSubmit}>

        <label>Task Title</label>

        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError('');
          }}
        />

        <label>Description</label>

        <textarea
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Add Task
        </button>

      </form>

    </div>
  );
}

export default AddTask;
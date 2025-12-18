import { useState, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import ThemeContext from '../contexts/ThemeContext';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';

export default function TaskManager() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('All');
  const { theme } = useContext(ThemeContext);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleCompleted = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Task Manager</h2>
      <form onSubmit={addTask} className="mb-4">
        <Input
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="New task"
        />
        <Button type="submit" className="mt-2">Add Task</Button>
      </form>
      <div className="flex space-x-2 mb-4">
        <Button variant={filter === 'All' ? 'default' : 'secondary'} onClick={() => setFilter('All')}>All</Button>
        <Button variant={filter === 'Active' ? 'default' : 'secondary'} onClick={() => setFilter('Active')}>Active</Button>
        <Button variant={filter === 'Completed' ? 'default' : 'secondary'} onClick={() => setFilter('Completed')}>Completed</Button>
      </div>
      <div className="space-y-2">
        {filteredTasks.map(task => (
          <Card key={task.id}>
            <CardContent className="flex justify-between items-center pt-6">
              <span className={`${task.completed ? 'line-through text-muted-foreground' : ''}`}>{task.text}</span>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => toggleCompleted(task.id)}>
                  {task.completed ? 'Undo' : 'Complete'}
                </Button>
                <Button variant="destructive" onClick={() => deleteTask(task.id)}>Delete</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
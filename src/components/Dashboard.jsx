import ProductList from './ProductList';
import TaskManager from './TaskManager';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <ProductList />
      <TaskManager />
    </div>
  );
}

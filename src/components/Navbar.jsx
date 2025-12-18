import { useContext } from 'react';
import ThemeContext from '../contexts/ThemeContext';
import { Button } from '../ui/button';

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="bg-card shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold">Product Dashboard</h1>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <a href="#" className="border-transparent text-muted-foreground hover:border-border hover:text-foreground inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Home
              </a>
              <a href="#" className="border-transparent text-muted-foreground hover:border-border hover:text-foreground inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Products
              </a>
              <a href="#" className="border-transparent text-muted-foreground hover:border-border hover:text-foreground inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Tasks
              </a>
            </div>
          </div>
          <div className="flex items-center">
            <Button variant="secondary" onClick={toggleTheme}>
              {theme === 'light' ? 'Dark' : 'Light'} Mode
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
import { ThemeProvider } from './contexts/ThemeContext';
import Header from "./components/Header";
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

export default function App() {
    return (
        <>
            <ThemeProvider>
            <Header />
            <Layout>
            <Dashboard />
            </Layout>
            </ThemeProvider>    
        </>
    );
}

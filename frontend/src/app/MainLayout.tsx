import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar/Navbar';

interface MainLayoutProps {
    children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
    const location = useLocation();

    // Define explicitly where the navbar SHOULD show
    // Usually only on dashboard pages
    const isDashboardPage = location.pathname === '/' || location.pathname === '/bookings';
    const showNavbar = isDashboardPage;

    return (
        <div className="app">
            {showNavbar && <Navbar />}
            <main className={!showNavbar ? 'no-navbar' : ''}>
                {children}
            </main>
        </div>
    );
};

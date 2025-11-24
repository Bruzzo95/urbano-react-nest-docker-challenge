import { BookOpen, Home, LogOut, Users } from 'react-feather';
import { useHistory } from 'react-router';
import { Link } from 'react-router-dom';

import urbanoLogo from '../../assets/urbano-logo-white.png';
import useAuth from '../../hooks/useAuth';
import authService from '../../services/AuthService';
import SidebarItem from './SidebarItem';

interface SidebarProps {
  className: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const history = useHistory();

  const { authenticatedUser, setAuthenticatedUser } = useAuth();

  const handleLogout = async () => {
    await authService.logout();
    setAuthenticatedUser(null);
    history.push('/login');
  };

  return (
    <div className={'sidebar gap-12' + className}>
      <Link to="/" className="no-underline text-black">
        <img src={urbanoLogo} alt="Carna Project Logo" className="w-full" />
      </Link>

      <nav className="p-8 flex flex-col gap-4 flex-grow">
        <SidebarItem to="/">
          <p className="flex flex-start w-full">
            <Home />
          </p>
          <p className="w-full text-center absolute">Dashboard</p>
        </SidebarItem>

        <SidebarItem to="/courses">
          <p className="flex flex-start w-full">
            <BookOpen />
          </p>
          <p className="w-full text-center absolute">Courses</p>
        </SidebarItem>

        {authenticatedUser.role === 'admin' ? (
          <SidebarItem to="/users">
            <p className="flex flex-start w-full">
              <Users />
            </p>
            <p className="w-full text-center absolute">Users</p>
          </SidebarItem>
        ) : null}
      </nav>

      <button
        className="text-white rounded-md p-3 transition-colors flex gap-3 justify-center items-center font-semibold focus:outline-none"
        onClick={handleLogout}
      >
        <LogOut /> Logout
      </button>
    </div>
  );
}

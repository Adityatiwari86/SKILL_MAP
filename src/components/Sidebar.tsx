import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, BarChart3, Users, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Sidebar: React.FC = () => {
    const authContext = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        authContext?.logout();
        navigate('/login');
    };

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: BrainCircuit, label: 'Skills', path: '/skills' },
        { icon: BarChart3, label: 'Progress', path: '/progress' },
        { icon: Users, label: 'Users', path: '/users' },
    ];

    return (
        <aside className="w-64 bg-white p-6 flex flex-col shadow-md">
            <h1 className="text-2xl font-bold text-gray-900 mb-10">SkillMap</h1>
            <nav className="flex-1">
                <ul>
                    {navItems.map((item) => (
                        <li key={item.label}>
                            <NavLink
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    `flex items-center p-3 my-2 rounded-lg transition-colors ${
                                    isActive
                                        ? 'bg-orange-accent text-white'
                                        : 'text-gray-600 hover:bg-gray-100'
                                    }`
                                }
                            >
                                <item.icon className="w-5 h-5 mr-3" />
                                <span className="font-medium">{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <div>
                <button
                    onClick={handleLogout}
                    className="flex items-center p-3 w-full rounded-lg text-gray-600 hover:bg-gray-100"
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

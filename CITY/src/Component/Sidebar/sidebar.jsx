import './sidebar.css';

function Sidebar({ onSelect, activeView }) {
    const items = [
        { label: 'Dashboard', value: 'dashboard' },
        { label: 'Student', value: 'students' },
        { label: 'Companies', value: 'companies' },
        { label: 'Placements', value: 'placements' },
        { label: 'Reports', value: 'reports' },
        { label: 'Register', value: 'register' },
        { label: 'Login', value: 'login' }
    ];

    return (
        <ul className="sidebar">
            {items.map((item) => (
                <li
                    key={item.value}
                    className={activeView === item.value ? 'active' : ''}
                    onClick={() => onSelect(item.value)}
                >
                    {item.label}
                </li>
            ))}
        </ul>
    );
}

export default Sidebar;
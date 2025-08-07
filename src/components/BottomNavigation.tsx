import { Link, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  icon: string;
  label: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { path: '/', icon: 'fas fa-camera-retro', label: 'Scan' },
  { path: '/streak', icon: 'fas fa-fire', label: 'Streak' },
  { path: '/leaderboard', icon: 'fas fa-trophy', label: 'Leaderboard' },
  { path: '/wallet', icon: 'fas fa-wallet', label: 'Wallet', badge: 3 },
  { path: '/tips', icon: 'fas fa-lightbulb', label: 'Tips' }
];

const BottomNavigation: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col mt-6">
      <nav 
        className="border-t-solid flex justify-around items-center pt-4 pr-6 pb-4 pl-6 border-t-solid border-t-[1px]" 
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 1)', 
          borderTopColor: 'rgba(229, 231, 235, 1)' 
        }}
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const color = isActive ? 'rgba(93, 187, 99, 1)' : 'rgba(107, 114, 129, 1)';
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className="nav-item grow shrink"
              style={{ flexBasis: '0%', color }}
            >
              <div className="nav-icon relative">
                {item.badge && (
                  <div 
                    className="badge"
                    style={{ backgroundColor: 'rgba(255, 193, 7, 1)', color: 'rgba(255, 255, 255, 1)' }}
                  >
                    {item.badge}
                  </div>
                )}
                <i className={item.icon}></i>
              </div>
              <span className="text-xs">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div 
        style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} 
        className="flex justify-center items-center h-[34px]"
      >
        <div 
          style={{ backgroundColor: 'rgba(0, 0, 0, 1)', opacity: '30%' }} 
          className="w-[134px] h-[5px] rounded-tl-[3px] rounded-tr-[3px] rounded-br-[3px] rounded-bl-[3px]"
        ></div>
      </div>
    </div>
  );
};

export default BottomNavigation;
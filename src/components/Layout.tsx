import StatusBar from './StatusBar';
import BottomNavigation from './BottomNavigation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div 
      className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex relative flex-col justify-between w-[390px] min-h-[844px] mx-auto" 
      style={{ 
        backgroundColor: 'rgba(249, 250, 251, 1)', 
        lineHeight: 1.4, 
        color: 'rgba(31, 41, 55, 1)' 
      }}
    >
      <div>
        <StatusBar />
        {children}
      </div>
      <BottomNavigation />
    </div>
  );
};

export default Layout;
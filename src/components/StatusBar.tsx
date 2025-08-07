const StatusBar: React.FC = () => {
  return (
    <div 
      style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} 
      className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium"
    >
      <div className="time">9:41</div>
      <div 
        style={{ rowGap: '0.375rem', columnGap: '0.375rem' }} 
        className="text-xs flex"
      >
        <i className="fas fa-signal-perfect"></i>
        <i className="fas fa-wifi-strong"></i>
        <i className="fas fa-battery-three-quarters"></i>
      </div>
    </div>
  );
};

export default StatusBar;
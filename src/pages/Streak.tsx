const Streak: React.FC = () => {
  const calendarDays = [
    // Week 1
    { day: 28, active: true, isToday: false },
    { day: 29, active: true, isToday: false },
    { day: 30, active: true, isToday: false },
    { day: 31, active: true, isToday: false },
    { day: 1, active: true, isToday: false },
    { day: 2, active: true, isToday: false },
    { day: 3, active: true, isToday: false },
    // Week 2
    { day: 4, active: true, isToday: false },
    { day: 5, active: true, isToday: false },
    { day: 6, active: true, isToday: false },
    { day: 7, active: true, isToday: false },
    { day: 8, active: true, isToday: false },
    { day: 9, active: true, isToday: false },
    { day: 10, active: true, isToday: false },
    // Week 3
    { day: 11, active: true, isToday: false },
    { day: 12, active: true, isToday: false },
    { day: 13, active: true, isToday: false },
    { day: 14, active: true, isToday: true },
    { day: 15, active: false, isToday: false },
    { day: 16, active: false, isToday: false },
    { day: 17, active: false, isToday: false },
    // Week 4
    { day: 18, active: false, isToday: false },
    { day: 19, active: false, isToday: false },
    { day: 20, active: false, isToday: false },
    { day: 21, active: false, isToday: false },
    { day: 22, active: false, isToday: false },
    { day: 23, active: false, isToday: false },
    { day: 24, active: false, isToday: false },
  ];

  const achievements = [
    { icon: 'fas fa-sprout', label: '7-Day', unlocked: true },
    { icon: 'fas fa-tree', label: '10-Day', unlocked: true },
    { icon: 'fas fa-leaf', label: '30-Day', unlocked: false },
    { icon: 'fas fa-mountain', label: '60-Day', unlocked: false }
  ];

  return (
    <div>
      <main className="flex flex-col pt-6 pr-6 pb-6 pl-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-medium">Your Streak</h1>
          <div 
            style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
            className="flex items-center gap-y-2 gap-x-2 pt-2 pr-3 pb-2 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
          >
            <div 
              style={{ backgroundColor: 'rgba(255, 193, 7, 1)' }} 
              className="flex justify-center items-center w-6 h-6 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
            >
              <i 
                className="fas fa-star text-xs" 
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              ></i>
            </div>
            <span className="font-medium">285 EcoPoints</span>
          </div>
        </div>

        {/* Current Streak Display */}
        <div 
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 1)', 
            boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
          }} 
          className="mb-6 pt-6 pr-6 pb-6 pl-6 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
        >
          <div className="flex justify-center">
            <div className="flex flex-col items-center">
              <div 
                className="streak-circle flex justify-center items-center w-24 h-24 mb-4 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full" 
                style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}
              >
                <div 
                  style={{ backgroundColor: 'rgba(93, 187, 99, 1)' }} 
                  className="flex justify-center items-center w-20 h-20 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <span 
                    style={{ color: 'rgba(255, 255, 255, 1)' }} 
                    className="text-[40px] font-medium"
                  >
                    14
                  </span>
                </div>
              </div>
              <h2 className="text-xl mb-1 font-medium">Current Streak</h2>
              <p 
                style={{ color: 'rgba(107, 114, 129, 1)' }} 
                className="text-sm"
              >
                Consecutive Days
              </p>
              <div className="w-full mt-6">
                <div className="text-sm flex justify-between mb-2">
                  <span style={{ color: 'rgba(107, 114, 129, 1)' }}>Progress to 30-day milestone</span>
                  <span className="font-medium">14/30</span>
                </div>
                <div className="progress-bar w-full">
                  <div className="progress-value" style={{ width: '47%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar View */}
        <div 
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 1)', 
            boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
          }} 
          className="mb-6 pt-6 pr-6 pb-6 pl-6 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
        >
          <h3 className="mb-4 font-medium">February 2024</h3>
          
          {/* Days of Week Header */}
          <div className="flex justify-between mb-4">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
              <span 
                key={day}
                style={{ color: 'rgba(107, 114, 129, 1)' }} 
                className="text-xs text-center w-10"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-3">
            {calendarDays.map((dayData, index) => (
              <div
                key={index}
                className={`streak-day ${dayData.active ? 'streak-day-active' : 'streak-day-inactive'}`}
              >
                {dayData.isToday ? (
                  <div className="relative">
                    <span>{dayData.day}</span>
                    <div 
                      style={{ backgroundColor: 'rgba(255, 152, 0, 1)' }} 
                      className="absolute -top-1 -right-1 w-3 h-3 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                    ></div>
                  </div>
                ) : (
                  dayData.day
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Motivational Message */}
        <div 
          style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
          className="mb-4 pt-6 pr-6 pb-6 pl-6 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
        >
          <div className="flex items-start gap-y-4 gap-x-4">
            <div 
              style={{ backgroundColor: 'rgba(255, 193, 7, 1)' }} 
              className="flex shrink-0 justify-center items-center w-10 h-10 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
            >
              <i 
                className="fas fa-fire" 
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              ></i>
            </div>
            <div>
              <h3 className="mb-1 font-medium">You're on fire!</h3>
              <p 
                style={{ color: 'rgba(107, 114, 129, 1)' }}
              >
                Keep your streak going and earn a bonus 50 EcoPoints when you reach 15 consecutive days!
              </p>
            </div>
          </div>
        </div>

        {/* Recent Achievements */}
        <div 
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 1)', 
            boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
          }} 
          className="mb-6 pt-6 pr-6 pb-6 pl-6 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
        >
          <h3 className="mb-4 font-medium">Recent Achievements</h3>
          <div className="flex justify-between">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex flex-col items-center">
                <div 
                  style={{ backgroundColor: achievement.unlocked ? 'rgba(93, 187, 99, 1)' : 'rgba(165, 214, 167, 1)' }} 
                  className="flex justify-center items-center w-14 h-14 mb-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <i 
                    className={`${achievement.icon} text-xl`} 
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  ></i>
                </div>
                <span 
                  style={{ color: 'rgba(107, 114, 129, 1)' }} 
                  className="text-xs"
                >
                  {achievement.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Streak;
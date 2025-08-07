import { useState } from 'react';

const Leaderboard: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Global');
  
  const leaderboardData = [
    { rank: 1, name: 'Mike', points: 1485, avatar: '👨', activity: '2h ago' },
    { rank: 2, name: 'Emma', points: 1250, avatar: '👩', activity: '5h ago' },
    { rank: 3, name: 'Sophia', points: 1120, avatar: '👩‍🦱', activity: '30m ago' },
    { rank: 4, name: 'David', points: 1050, avatar: '👨‍🦲', activity: '1d ago' },
    { rank: 5, name: 'Olivia', points: 980, avatar: '👱‍♀️', activity: '3h ago' },
  ];

  const getRankBadgeStyle = (rank: number) => {
    if (rank === 1) return 'rgba(255, 193, 7, 1)'; // Gold
    if (rank === 2) return 'rgba(165, 214, 167, 1)'; // Silver
    if (rank === 3) return 'rgba(255, 152, 0, 1)'; // Bronze
    return 'rgba(243, 244, 246, 1)'; // Default
  };

  const filters = ['Global', 'Friends', 'Monthly'];

  return (
    <div>
      <header 
        className="border-b-solid flex justify-between items-center h-14 pr-6 pl-6 border-b-solid border-b-[1px]" 
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 1)', 
          paddingTop: '0.375rem', 
          paddingBottom: '0.375rem', 
          borderTopColor: 'rgba(229, 231, 235, 1)', 
          borderRightColor: 'rgba(229, 231, 235, 1)', 
          borderBottomColor: 'rgba(229, 231, 235, 1)', 
          borderLeftColor: 'rgba(229, 231, 235, 1)' 
        }}
      >
        <h1 className="text-xl font-medium">Leaderboard</h1>
        <div className="flex items-center gap-y-2 gap-x-2">
          <div 
            style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
            className="flex items-center gap-y-1 gap-x-1 pt-2 pr-3 pb-2 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
          >
            <div 
              style={{ backgroundColor: 'rgba(255, 193, 7, 1)' }} 
              className="flex justify-center items-center w-5 h-5 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
            >
              <i 
                className="fas fa-star text-xs" 
                style={{ color: 'rgba(255, 255, 255, 1)' }}
              ></i>
            </div>
            <span className="font-medium">785</span>
          </div>
        </div>
      </header>

      <main className="flex flex-col pt-6 pr-6 pb-6 pl-6">
        <section className="mb-6">
          <h2 className="text-lg mb-4 font-medium">Top Rankings</h2>
          <div className="flex justify-around mb-2">
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="overflow-x-hidden overflow-y-hidden w-16 h-16 mb-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center text-2xl">
                    👩
                  </div>
                </div>
                <div 
                  style={{ 
                    backgroundColor: 'rgba(165, 214, 167, 1)', 
                    borderTopColor: 'rgba(255, 255, 255, 1)', 
                    borderRightColor: 'rgba(255, 255, 255, 1)', 
                    borderBottomColor: 'rgba(255, 255, 255, 1)', 
                    borderLeftColor: 'rgba(255, 255, 255, 1)' 
                  }} 
                  className="flex absolute -right-1 -bottom-1 justify-center items-center w-6 h-6 border-t-solid border-r-solid border-b-solid border-l-solid border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <span className="text-xs font-medium">2</span>
                </div>
              </div>
              <p className="font-medium">Emma</p>
              <p 
                style={{ color: 'rgba(107, 114, 129, 1)' }} 
                className="text-xs"
              >
                1,250 pts
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="relative">
                <div 
                  style={{ 
                    boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 0 2px rgba(255, 193, 7, 1), 0 0 rgba(0, 0, 0, 0)' 
                  }} 
                  className="overflow-x-hidden overflow-y-hidden w-20 h-20 mb-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-3xl">
                    👨
                  </div>
                </div>
                <div 
                  style={{ 
                    backgroundColor: 'rgba(255, 193, 7, 1)', 
                    borderTopColor: 'rgba(255, 255, 255, 1)', 
                    borderRightColor: 'rgba(255, 255, 255, 1)', 
                    borderBottomColor: 'rgba(255, 255, 255, 1)', 
                    borderLeftColor: 'rgba(255, 255, 255, 1)' 
                  }} 
                  className="flex absolute -right-1 -bottom-1 justify-center items-center w-8 h-8 border-t-solid border-r-solid border-b-solid border-l-solid border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <i 
                    className="fas fa-crown" 
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  ></i>
                </div>
              </div>
              <p className="font-medium">Mike</p>
              <p 
                style={{ color: 'rgba(107, 114, 129, 1)' }} 
                className="text-xs"
              >
                1,485 pts
              </p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="overflow-x-hidden overflow-y-hidden w-16 h-16 mb-2 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full">
                  <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center text-2xl">
                    👩‍🦱
                  </div>
                </div>
                <div 
                  style={{ 
                    backgroundColor: 'rgba(255, 152, 0, 1)', 
                    borderTopColor: 'rgba(255, 255, 255, 1)', 
                    borderRightColor: 'rgba(255, 255, 255, 1)', 
                    borderBottomColor: 'rgba(255, 255, 255, 1)', 
                    borderLeftColor: 'rgba(255, 255, 255, 1)' 
                  }} 
                  className="flex absolute -right-1 -bottom-1 justify-center items-center w-6 h-6 border-t-solid border-r-solid border-b-solid border-l-solid border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <span className="text-xs font-medium">3</span>
                </div>
              </div>
              <p className="font-medium">Sophia</p>
              <p 
                style={{ color: 'rgba(107, 114, 129, 1)' }} 
                className="text-xs"
              >
                1,120 pts
              </p>
            </div>
          </div>
        </section>

        {/* Your Position */}
        <section 
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 1)', 
            boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
          }} 
          className="mb-6 pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-y-3 gap-x-3">
              <div className="overflow-x-hidden overflow-y-hidden w-12 h-12 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-xl">
                  🙂
                </div>
              </div>
              <div>
                <p className="font-medium">You</p>
                <p 
                  style={{ color: 'rgba(107, 114, 129, 1)' }} 
                  className="text-sm"
                >
                  785 pts
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <div 
                style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
                className="pt-1 pr-3 pb-1 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
              >
                <span className="font-medium">Rank: 12</span>
              </div>
            </div>
          </div>
          <div className="mt-4">
            <div className="text-sm flex justify-between mb-2">
              <span style={{ color: 'rgba(107, 114, 129, 1)' }}>To rank 11 (Alex - 890 pts)</span>
              <span className="font-medium">105 pts needed</span>
            </div>
            <div className="progress-bar w-full">
              <div className="progress-value" style={{ width: '65%' }}></div>
            </div>
          </div>
        </section>

        {/* Filter Buttons */}
        <div className="flex gap-y-2 gap-x-2 mb-4">
          {filters.map((filter) => (
            <button 
              key={filter}
              style={{ 
                backgroundColor: activeFilter === filter ? 'rgba(93, 187, 99, 1)' : 'rgba(243, 244, 246, 1)', 
                flexBasis: '0%', 
                color: activeFilter === filter ? 'rgba(255, 255, 255, 1)' : 'rgba(31, 41, 55, 1)' 
              }} 
              className="flex grow shrink justify-center items-center pt-2 pr-4 pb-2 pl-4 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg font-medium"
              onClick={() => setActiveFilter(filter)}
            >
              <span>{filter}</span>
            </button>
          ))}
        </div>

        {/* Full Leaderboard */}
        <section className="mb-6">
          <h2 className="text-lg mb-4 font-medium">Leaderboard</h2>
          <div className="flex flex-col gap-y-3 gap-x-3">
            {leaderboardData.map((user) => (
              <div 
                key={user.rank}
                className="leaderboard-item flex items-center pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl" 
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 1)', 
                  boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
                }}
              >
                <div 
                  className="rank-badge mr-3" 
                  style={{ backgroundColor: getRankBadgeStyle(user.rank) }}
                >
                  <span 
                    style={{ color: user.rank <= 3 ? 'rgba(255, 255, 255, 1)' : undefined }} 
                    className="font-medium"
                  >
                    {user.rank}
                  </span>
                </div>
                <div className="overflow-x-hidden overflow-y-hidden w-10 h-10 mr-3 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-lg">
                    {user.avatar}
                  </div>
                </div>
                <div style={{ flexBasis: '0%' }} className="grow shrink">
                  <p className="font-medium">{user.name}</p>
                  <p 
                    style={{ color: 'rgba(107, 114, 129, 1)' }} 
                    className="text-xs"
                  >
                    Active {user.activity}
                  </p>
                </div>
                <div 
                  style={{ color: 'rgba(93, 187, 99, 1)' }} 
                  className="font-medium"
                >
                  {user.points} pts
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Leaderboard;
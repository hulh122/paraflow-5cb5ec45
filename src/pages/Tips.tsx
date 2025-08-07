import { useState } from 'react';

const Tips: React.FC = () => {
  const [activeTab, setActiveTab] = useState('General');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = ['General', 'Types 1-2', 'Types 3-7'];
  const filters = ['All Guidelines', 'Your Area', 'Recently Viewed'];

  const recyclingCategories = [
    { name: 'Plastic', description: 'Types 1-7, containers', icon: 'fas fa-wine-bottle' },
    { name: 'Paper', description: 'Cardboard, magazines', icon: 'fas fa-newspaper' },
    { name: 'Glass', description: 'Bottles, containers', icon: 'fas fa-glass' },
    { name: 'Metal', description: 'Cans, aluminum foil', icon: 'fas fa-can-food' }
  ];

  const plasticGuidelines = [
    { title: 'Empty completely', desc: 'Remove all contents from containers' },
    { title: 'Rinse containers', desc: 'Quick rinse to remove food residue' },
    { title: 'Remove lids and caps', desc: 'If different material than bottle' }
  ];

  const regionalGuidelines = [
    'Plastic bags must be dropped off at store collection points',
    'Black plastic containers are not recyclable in this region'
  ];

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
        <h1 className="text-xl font-medium">Recycling Tips</h1>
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
        {/* Search and Filters */}
        <div className="mb-6">
          <div 
            className="search-input flex items-center mb-4 pt-3 pr-3 pb-3 pl-3"
          >
            <i 
              className="fas fa-search mr-2" 
              style={{ color: 'rgba(107, 114, 129, 1)' }}
            ></i>
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ flexBasis: '0%' }} 
              placeholder="Search items or materials..." 
              className="text-sm bg-transparent grow shrink outline-none"
            />
          </div>
          
          <div className="overflow-x-auto flex gap-y-3 gap-x-3">
            {filters.map((filter, index) => (
              <button
                key={filter}
                style={{ 
                  backgroundColor: index === 0 ? 'rgba(93, 187, 99, 1)' : 'rgba(243, 244, 246, 1)', 
                  color: index === 0 ? 'rgba(255, 255, 255, 1)' : 'rgba(31, 41, 55, 1)' 
                }} 
                className="text-sm whitespace-nowrap pt-2 pr-4 pb-2 pl-4 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Recycling Categories */}
        <section className="mb-6">
          <h2 className="text-lg mb-4 font-medium">Recycling Categories</h2>
          <div className="grid grid-cols-2 gap-y-4 gap-x-4">
            {recyclingCategories.map((category) => (
              <div 
                key={category.name}
                className="coupon-card overflow-x-hidden overflow-y-hidden flex flex-col pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl" 
                style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}
              >
                <div className="flex justify-center mb-3">
                  <div 
                    style={{ backgroundColor: 'rgba(165, 214, 167, 1)' }} 
                    className="flex justify-center items-center w-12 h-12 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                  >
                    <i 
                      className={category.icon} 
                      style={{ color: 'rgba(255, 255, 255, 1)' }}
                    ></i>
                  </div>
                </div>
                <h3 className="text-center mb-1 font-medium">{category.name}</h3>
                <p 
                  style={{ color: 'rgba(107, 114, 129, 1)' }} 
                  className="text-xs text-center"
                >
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Plastic Guidelines */}
        <section className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium">Plastic Guidelines</h2>
            <button 
              style={{ color: 'rgba(93, 187, 99, 1)' }} 
              className="text-sm flex items-center font-medium"
            >
              <span>See All</span>
              <i className="fas fa-angle-right ml-1"></i>
            </button>
          </div>

          {/* Tab Navigation */}
          <div 
            style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
            className="overflow-x-hidden overflow-y-hidden flex mb-4 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`category-tab text-sm text-center pt-2 pb-2 font-medium ${
                  activeTab === tab ? 'active' : ''
                }`}
                style={{ 
                  color: activeTab === tab ? 'rgba(255, 255, 255, 1)' : 'rgba(31, 41, 55, 1)' 
                }}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div 
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 1)', 
              boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
            }} 
            className="pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
          >
            <div className="flex items-start gap-y-3 gap-x-3 mb-4">
              <div 
                style={{ backgroundColor: 'rgba(93, 187, 99, 1)' }} 
                className="flex shrink-0 justify-center items-center w-10 h-10 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
              >
                <i 
                  className="fas fa-recycle" 
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                ></i>
              </div>
              <div>
                <h3 className="mb-1 font-medium">General Plastic Guidelines</h3>
                <p 
                  style={{ color: 'rgba(107, 114, 129, 1)' }} 
                  className="text-sm"
                >
                  Follow these steps for all plastic items before recycling
                </p>
              </div>
            </div>
            
            <div 
              style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
              className="pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
            >
              <ul className="pl-5">
                {plasticGuidelines.map((item, index) => (
                  <li 
                    key={index}
                    className={`flex items-start gap-y-2 gap-x-2 ${index < plasticGuidelines.length - 1 ? 'mb-3' : ''}`}
                  >
                    <i 
                      className="fas fa-circle-check" 
                      style={{ 
                        marginTop: '0.125rem', 
                        color: 'rgba(93, 187, 99, 1)' 
                      }}
                    ></i>
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p 
                        style={{ color: 'rgba(107, 114, 129, 1)' }} 
                        className="text-sm"
                      >
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Regional Guidelines */}
        <section className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium">Regional Guidelines</h2>
            <div 
              style={{ color: 'rgba(93, 187, 99, 1)' }} 
              className="text-sm flex items-center font-medium"
            >
              <i className="fas fa-map-marker-alt mr-1"></i>
              <span>San Francisco</span>
            </div>
          </div>
          
          <div 
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 1)', 
              boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
            }} 
            className="pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
          >
            <p className="text-sm mb-4">Special rules for your area that may differ from general guidelines:</p>
            {regionalGuidelines.map((guideline, index) => (
              <div 
                key={index}
                style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
                className={`flex items-center gap-y-3 gap-x-3 pt-3 pr-3 pb-3 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg ${
                  index < regionalGuidelines.length - 1 ? 'mb-3' : ''
                }`}
              >
                <div 
                  style={{ backgroundColor: 'rgba(255, 152, 0, 1)' }} 
                  className="flex shrink-0 justify-center items-center w-8 h-8 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <i 
                    className="fas fa-exclamation text-xs" 
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  ></i>
                </div>
                <p className="text-sm">{guideline}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Did You Know Section */}
        <section className="mb-6">
          <h2 className="text-lg mb-4 font-medium">Did You Know?</h2>
          <div 
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 1)', 
              boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
            }} 
            className="overflow-x-hidden overflow-y-hidden rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
          >
            <div className="w-full h-[180px] bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-6xl">
              ♻️
            </div>
            <div className="pt-4 pr-4 pb-4 pl-4">
              <h3 className="mb-2 font-medium">Plastic Recycling Facts</h3>
              <p 
                style={{ color: 'rgba(107, 114, 129, 1)' }} 
                className="text-sm mb-3"
              >
                Only 9% of all plastic ever produced has been recycled. Making conscious choices about plastic use and proper recycling can help increase this percentage.
              </p>
              <button 
                style={{ 
                  backgroundColor: 'rgba(93, 187, 99, 1)', 
                  color: 'rgba(255, 255, 255, 1)' 
                }} 
                className="text-sm w-full pt-2 pb-2 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg font-medium"
              >
                Learn More
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Tips;
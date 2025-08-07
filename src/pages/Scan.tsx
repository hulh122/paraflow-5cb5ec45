import { useState } from 'react';
import type { WasteItem } from '../types';

const mockWasteItem: WasteItem = {
  id: '1',
  name: 'Plastic Bottle',
  category: 'Recyclable Plastic',
  type: 'Type 1 - PET',
  ecoPoints: 10,
  instructions: [
    'Empty and rinse bottle',
    'Remove cap (if different material)',
    'Place in recycling bin'
  ],
  recyclable: true
};

const Scan: React.FC = () => {
  const [hasScanned, setHasScanned] = useState(true); // Start with scanned state for demo
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleCapture = () => {
    setHasScanned(true);
  };

  const handleConfirmDisposal = () => {
    setIsConfirmed(true);
    // In a real app, this would award points and update user data
  };

  return (
    <div>
      <main className="flex flex-col">
        {/* Camera Interface */}
        <div 
          style={{ backgroundColor: 'rgba(0, 0, 0, 1)' }} 
          className="flex relative flex-col justify-center items-center h-[550px]"
        >
          <img 
            alt="Camera viewfinder showing a plastic bottle on a light surface" 
            src="https://static-dev.paraflowcontent.com/public/resource/image/790c6265-daf8-4697-940b-1bb10d58f9ec.jpeg" 
            className="w-[390px] h-[550px] object-cover"
          />
          
          {/* Scan Overlay */}
          <div 
            style={{ top: 0, right: 0, bottom: 0, left: 0 }} 
            className="flex absolute flex-col justify-center items-center"
          >
            <div 
              style={{ 
                borderTopColor: 'rgba(93, 187, 99, 1)', 
                borderRightColor: 'rgba(93, 187, 99, 1)', 
                borderBottomColor: 'rgba(93, 187, 99, 1)', 
                borderLeftColor: 'rgba(93, 187, 99, 1)' 
              }} 
              className="flex justify-center items-center w-64 h-64 border-t-solid border-r-solid border-b-solid border-l-solid border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
            >
              <div 
                className="scan-pulse w-56 h-56 border-t-solid border-r-solid border-b-solid border-l-solid border-t-[2px] border-r-[2px] border-b-[2px] border-l-[2px] rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl" 
                style={{ 
                  opacity: '60%', 
                  borderTopColor: 'rgba(93, 187, 99, 1)', 
                  borderRightColor: 'rgba(93, 187, 99, 1)', 
                  borderBottomColor: 'rgba(93, 187, 99, 1)', 
                  borderLeftColor: 'rgba(93, 187, 99, 1)' 
                }}
              ></div>
            </div>
            {!hasScanned && (
              <p 
                style={{ color: 'rgba(255, 255, 255, 1)' }} 
                className="text-sm mt-6 font-medium"
              >
                Center object in frame
              </p>
            )}
          </div>

          {/* Capture Button */}
          <div 
            style={{ right: 0, left: 0 }} 
            className="flex absolute bottom-6 justify-center"
          >
            <button 
              className="capture-button flex justify-center items-center w-16 h-16 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full" 
              style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}
              onClick={handleCapture}
            >
              <div 
                style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }} 
                className="w-14 h-14 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
              ></div>
            </button>
          </div>

          {/* Flash and Flip Camera Controls */}
          <div 
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }} 
            className="absolute top-4 right-4 pt-3 pr-3 pb-3 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
          >
            <i 
              className="fas fa-zap" 
              style={{ color: 'rgba(255, 255, 255, 1)' }}
            ></i>
          </div>
          <div 
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }} 
            className="absolute top-4 left-4 pt-3 pr-3 pb-3 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
          >
            <i 
              className="fas fa-sync-alt" 
              style={{ color: 'rgba(255, 255, 255, 1)' }}
            ></i>
          </div>
        </div>

        {/* Results Card */}
        {hasScanned && (
          <div 
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 1)', 
              boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
            }} 
            className="-mt-6 pt-6 pr-6 pb-6 pl-6 rounded-tl-xl rounded-tr-xl"
          >
            {/* Item Identification */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-medium">{mockWasteItem.name}</h2>
                <p 
                  style={{ color: 'rgba(107, 114, 129, 1)' }} 
                  className="mt-1"
                >
                  {mockWasteItem.category} ({mockWasteItem.type})
                </p>
              </div>
              <div 
                style={{ 
                  backgroundColor: 'rgba(93, 187, 99, 1)', 
                  color: 'rgba(255, 255, 255, 1)' 
                }} 
                className="pt-2 pr-2 pb-2 pl-2 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
              >
                <i className="fas fa-recycle"></i>
              </div>
            </div>

            {/* Disposal Instructions */}
            <div className="mb-6">
              <p className="mb-2 font-medium">Disposal Instructions:</p>
              <div 
                style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
                className="pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
              >
                <ul className="pl-5">
                  {mockWasteItem.instructions.map((instruction, index) => (
                    <li 
                      key={index}
                      className={`flex items-start gap-y-2 gap-x-2 ${index < mockWasteItem.instructions.length - 1 ? 'mb-2' : ''}`}
                    >
                      <i 
                        className="fas fa-circle-check" 
                        style={{ 
                          marginTop: '0.125rem', 
                          color: 'rgba(93, 187, 99, 1)' 
                        }}
                      ></i>
                      <span>{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* EcoPoints Reward */}
            <div 
              style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
              className="flex justify-between items-center mb-4 pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
            >
              <div className="flex items-center gap-y-2 gap-x-2">
                <div 
                  style={{ backgroundColor: 'rgba(255, 193, 7, 1)' }} 
                  className="flex justify-center items-center w-10 h-10 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
                >
                  <i 
                    className="fas fa-star" 
                    style={{ color: 'rgba(255, 255, 255, 1)' }}
                  ></i>
                </div>
                <div>
                  <p className="font-medium">EcoPoints</p>
                  <p 
                    style={{ color: 'rgba(107, 114, 129, 1)' }} 
                    className="text-sm"
                  >
                    For correct disposal
                  </p>
                </div>
              </div>
              <p 
                style={{ color: 'rgba(93, 187, 99, 1)' }} 
                className="text-xl font-medium"
              >
                +{mockWasteItem.ecoPoints}
              </p>
            </div>

            {/* Confirm Disposal Button */}
            <button 
              style={{ 
                backgroundColor: isConfirmed ? 'rgba(107, 114, 129, 1)' : 'rgba(93, 187, 99, 1)', 
                color: 'rgba(255, 255, 255, 1)' 
              }} 
              className="flex justify-center items-center gap-y-2 gap-x-2 w-full pt-3 pb-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg font-medium"
              onClick={handleConfirmDisposal}
              disabled={isConfirmed}
            >
              <span>{isConfirmed ? 'Disposal Confirmed ✓' : 'Confirm Disposal'}</span>
              {!isConfirmed && <i className="fas fa-camera-alt"></i>}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Scan;
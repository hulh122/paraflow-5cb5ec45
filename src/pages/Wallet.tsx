import { useState } from 'react';
import type { Coupon } from '../types';

const Wallet: React.FC = () => {
  const [redeemedCoupons, setRedeemedCoupons] = useState<string[]>([]);

  const availableCoupons: Coupon[] = [
    {
      id: '1',
      title: '$5 Off Fresh Produce',
      description: 'Valid at Fresh Mart locations',
      cost: 300,
      merchant: 'Fresh Mart',
      image: '🥬'
    },
    {
      id: '2',
      title: '10% Off Organic Items',
      description: 'Valid at Green Market stores',
      cost: 500,
      merchant: 'Green Market',
      image: '🥕'
    },
    {
      id: '3',
      title: 'Free Reusable Bag',
      description: 'At any Eco Foods location',
      cost: 200,
      merchant: 'Eco Foods',
      image: '🛍️'
    }
  ];

  const myRedeemedCoupons = [
    {
      id: '4',
      title: '15% Off First Purchase',
      description: 'Nature Basket stores',
      merchant: 'Nature Basket',
      expiresIn: '5 days',
      image: '🛒'
    },
    {
      id: '5',
      title: '$3 Off Local Produce',
      description: "Farmer's Market locations",
      merchant: "Farmer's Market",
      expiresIn: '2 days',
      image: '🥦'
    }
  ];

  const handleRedeem = (couponId: string) => {
    setRedeemedCoupons([...redeemedCoupons, couponId]);
  };

  return (
    <div>
      <header 
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 1)', 
          paddingTop: '0.375rem', 
          paddingBottom: '0.375rem', 
          borderTopColor: 'rgba(229, 231, 235, 1)', 
          borderRightColor: 'rgba(229, 231, 235, 1)', 
          borderBottomColor: 'rgba(229, 231, 235, 1)', 
          borderLeftColor: 'rgba(229, 231, 235, 1)' 
        }} 
        className="flex justify-between items-center h-14 pr-6 pl-6 border-b-solid border-b-[1px]"
      >
        <h1 className="text-xl font-medium">Coupon Wallet</h1>
        <button 
          style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
          className="flex justify-center items-center w-8 h-8 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg"
        >
          <i className="fas fa-info"></i>
        </button>
      </header>

      <main className="flex flex-col pt-6 pr-6 pb-6 pl-6">
        {/* EcoPoints Balance */}
        <div 
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 1)', 
            boxShadow: '0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 0 rgba(0, 0, 0, 0), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)' 
          }} 
          className="mb-6 pt-4 pr-4 pb-4 pl-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl"
        >
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center">
              <div 
                style={{ backgroundColor: 'rgba(255, 193, 7, 1)' }} 
                className="flex justify-center items-center w-10 h-10 mr-3 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full"
              >
                <i 
                  className="fas fa-star" 
                  style={{ color: 'rgba(255, 255, 255, 1)' }}
                ></i>
              </div>
              <div>
                <p 
                  style={{ color: 'rgba(107, 114, 129, 1)' }} 
                  className="text-sm"
                >
                  Available Balance
                </p>
                <h2 className="text-xl font-medium">1,250 EcoPoints</h2>
              </div>
            </div>
            <div>
              <button 
                style={{ 
                  backgroundColor: 'rgba(93, 187, 99, 1)', 
                  color: 'rgba(255, 255, 255, 1)' 
                }} 
                className="text-sm flex items-center pt-2 pr-4 pb-2 pl-4 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg font-medium"
              >
                <i className="fas fa-history mr-2"></i>
                <span>History</span>
              </button>
            </div>
          </div>
        </div>

        {/* Available Coupons */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium">Available Coupons</h2>
            <button 
              style={{ color: 'rgba(93, 187, 99, 1)' }} 
              className="text-sm flex items-center font-medium"
            >
              <span>See All</span>
              <i className="fas fa-angle-right ml-1"></i>
            </button>
          </div>
          
          <div>
            {availableCoupons.map((coupon) => (
              <div 
                key={coupon.id}
                className="coupon-card overflow-x-hidden overflow-y-hidden flex mb-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl" 
                style={{ backgroundColor: 'rgba(255, 255, 255, 1)', marginTop: 0 }}
              >
                <div 
                  style={{ backgroundColor: 'rgba(165, 214, 167, 1)' }} 
                  className="flex justify-center items-center w-[80px]"
                >
                  <div className="w-[60px] h-[60px] flex items-center justify-center text-2xl">
                    {coupon.image}
                  </div>
                </div>
                <div style={{ flexBasis: '0%' }} className="grow shrink pt-3 pr-3 pb-3 pl-3">
                  <div className="flex justify-between">
                    <h3 className="font-medium">{coupon.title}</h3>
                    <span 
                      style={{ color: 'rgba(93, 187, 99, 1)' }} 
                      className="font-medium"
                    >
                      {coupon.cost} pts
                    </span>
                  </div>
                  <p 
                    style={{ color: 'rgba(107, 114, 129, 1)' }} 
                    className="text-xs mb-2"
                  >
                    {coupon.description}
                  </p>
                  <button 
                    style={{ 
                      backgroundColor: redeemedCoupons.includes(coupon.id) 
                        ? 'rgba(107, 114, 129, 1)' 
                        : 'rgba(243, 244, 246, 1)', 
                      paddingTop: '0.375rem', 
                      paddingBottom: '0.375rem', 
                      color: redeemedCoupons.includes(coupon.id) 
                        ? 'rgba(255, 255, 255, 1)' 
                        : 'rgba(31, 41, 55, 1)' 
                    }} 
                    className="text-sm pr-3 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg font-medium"
                    onClick={() => handleRedeem(coupon.id)}
                    disabled={redeemedCoupons.includes(coupon.id)}
                  >
                    {redeemedCoupons.includes(coupon.id) ? 'Redeemed ✓' : 'Redeem'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Redeemed Coupons */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium">My Redeemed Coupons</h2>
            <button 
              style={{ color: 'rgba(93, 187, 99, 1)' }} 
              className="text-sm flex items-center font-medium"
            >
              <span>See All</span>
              <i className="fas fa-angle-right ml-1"></i>
            </button>
          </div>

          <div>
            {myRedeemedCoupons.map((coupon) => (
              <div 
                key={coupon.id}
                className="coupon-card overflow-x-hidden overflow-y-hidden flex mb-4 rounded-tl-xl rounded-tr-xl rounded-br-xl rounded-bl-xl" 
                style={{ backgroundColor: 'rgba(255, 255, 255, 1)', marginTop: 0 }}
              >
                <div 
                  style={{ backgroundColor: 'rgba(243, 244, 246, 1)' }} 
                  className="flex justify-center items-center w-[80px]"
                >
                  <div className="w-[60px] h-[60px] flex items-center justify-center text-2xl">
                    {coupon.image}
                  </div>
                </div>
                <div style={{ flexBasis: '0%' }} className="grow shrink pt-3 pr-3 pb-3 pl-3">
                  <div className="flex justify-between">
                    <h3 className="font-medium">{coupon.title}</h3>
                    <span style={{ color: 'rgba(156, 163, 175, 1)' }}>
                      Expires in {coupon.expiresIn}
                    </span>
                  </div>
                  <p 
                    style={{ color: 'rgba(107, 114, 129, 1)' }} 
                    className="text-xs mb-2"
                  >
                    {coupon.description}
                  </p>
                  <div className="flex gap-y-2 gap-x-2">
                    <button 
                      style={{ 
                        backgroundColor: 'rgba(93, 187, 99, 1)', 
                        flexBasis: '0%', 
                        paddingTop: '0.375rem', 
                        paddingBottom: '0.375rem', 
                        color: 'rgba(255, 255, 255, 1)' 
                      }} 
                      className="text-sm flex grow shrink justify-center items-center pr-3 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg font-medium"
                    >
                      <i className="fas fa-barcode mr-1"></i>
                      <span>Use</span>
                    </button>
                    <button 
                      style={{ 
                        backgroundColor: 'rgba(243, 244, 246, 1)', 
                        paddingTop: '0.375rem', 
                        paddingBottom: '0.375rem', 
                        color: 'rgba(31, 41, 55, 1)' 
                      }} 
                      className="text-sm flex justify-center items-center pr-3 pl-3 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-lg font-medium"
                    >
                      <i className="fas fa-info-circle"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Wallet;
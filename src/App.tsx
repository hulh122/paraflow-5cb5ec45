import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Scan from './pages/Scan';
import Streak from './pages/Streak';
import Leaderboard from './pages/Leaderboard';
import Wallet from './pages/Wallet';
import Tips from './pages/Tips';

// 获取基础路径，处理生产环境的子路径
const basename = import.meta.env.PROD ? '/paraflow-5cb5ec45' : '';

function App() {
  return (
    <Router basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<Scan />} />
          <Route path="/streak" element={<Streak />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/tips" element={<Tips />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
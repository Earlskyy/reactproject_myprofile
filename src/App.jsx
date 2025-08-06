import Header from './components/Header';
import Profile from './components/Profile';
import Footer from './components/Footer';
import './styles/main.css'; 

function App() {
  return (
    <div className="main-container">
      <Header />
        <div className="app-container">
            <Profile />
            <Footer />
        </div>
    </div>
  );
}

export default App;

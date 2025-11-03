import CryptoTicker from "./CryptoTicker";
import "./App.css"; // Genel stil dosyası

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Binance Gerçek Zamanlı Fiyat Takibi</h1>
        <CryptoTicker />
      </header>
    </div>
  );
}

export default App;

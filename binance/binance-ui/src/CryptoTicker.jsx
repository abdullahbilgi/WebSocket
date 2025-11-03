import React, { useState, useEffect, useRef } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import PriceChart from "./PriceChart"; // Yeni grafik bileşenini import et
import "./CryptoTicker.css";

const CryptoTicker = () => {
  const [klineData, setKlineData] = useState(null); // Gelen kline verisini tutacak state
  const prevPriceRef = useRef(null);
  const stompClientRef = useRef(null);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("WebSocket bağlantısı başarıyla kuruldu.");
        client.subscribe("/topic/crypto-data", (message) => {
          if (message.body) {
            const tradeData = JSON.parse(message.body);

            // Gelen veri artık kline verisi, kapanış fiyatını (c) kullanacağız
            const currentPrice = parseFloat(tradeData.k.c);

            let priceDirection = "same";
            if (prevPriceRef.current) {
              const prevPrice = parseFloat(prevPriceRef.current);
              if (currentPrice > prevPrice) {
                priceDirection = "up";
              } else if (currentPrice < prevPrice) {
                priceDirection = "down";
              }
            }

            setKlineData({ ...tradeData, priceDirection });
            prevPriceRef.current = currentPrice;
          }
        });
      },
      onStompError: (frame) => {
        console.error("Broker hatası: " + frame.headers["message"]);
        console.error("Hata Detayları: " + frame.body);
      },
    });

    client.activate();
    stompClientRef.current = client;

    return () => {
      if (stompClientRef.current) {
        stompClientRef.current.deactivate();
      }
    };
  });

  if (!klineData) {
    return <div className="loading">Veri bekleniyor...</div>;
  }

  const priceClass = `price ${klineData.priceDirection}`;

  return (
    <div>
      <div className="ticker-container">
        <h2>{klineData.s}</h2>
        <p className={priceClass}>
          Fiyat: <span>{parseFloat(klineData.k.c).toFixed(2)}</span>{" "}
          {/* Kapanış Fiyatı */}
        </p>
        <p className="quantity">
          Hacim: {parseFloat(klineData.k.v).toFixed(4)}
        </p>{" "}
        {/* Hacim */}
        <p className="time">
          Zaman: {new Date(klineData.k.T).toLocaleTimeString()}
        </p>
      </div>
      {/* Grafik Bileşenini Render Et ve Veriyi Prop Olarak Geç */}
      <PriceChart newKline={klineData} />
    </div>
  );
};

export default CryptoTicker;

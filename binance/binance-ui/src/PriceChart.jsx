import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const PriceChart = ({ newKline }) => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [
      {
        label: "Fiyat (USDT)",
        data: [],
        borderColor: "rgb(75, 192, 192)",
        backgroundColor: "rgba(75, 192, 192, 0.5)",
      },
    ],
  });

  useEffect(() => {
    if (newKline && newKline.k) {
      const { k } = newKline;

      // 🔥 Sadece mum kapandığında (x === true) yeni veri ekle
      if (k.x === true) {
        setChartData((prevData) => {
          const newLabel = new Date(k.T).toLocaleTimeString(); // Mum bitiş zamanı
          const newDataPoint = parseFloat(k.c); // Kapanış fiyatı

          const newLabels = [...prevData.labels, newLabel];
          const newData = [...prevData.datasets[0].data, newDataPoint];

          // Maksimum 60 veri tut (kaydırma)
          if (newLabels.length > 60) {
            newLabels.shift();
            newData.shift();
          }

          return {
            ...prevData,
            labels: newLabels,
            datasets: [
              {
                ...prevData.datasets[0],
                data: newData,
              },
            ],
          };
        });
      }
    }
  }, [newKline]);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Gerçek Zamanlı BTC/USDT Fiyat Grafiği" },
    },
    scales: {
      y: {
        ticks: {
          callback: (value) => "$" + value.toFixed(2),
        },
      },
    },
  };

  return (
    <div
      className="chart-container"
      style={{ width: "700px", margin: "0 auto" }}
    >
      <Line options={options} data={chartData} />
    </div>
  );
};

export default PriceChart;

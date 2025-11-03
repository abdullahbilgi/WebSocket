package com.example.websocket.service;

import org.java_websocket.client.WebSocketClient;
import org.java_websocket.handshake.ServerHandshake;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.URISyntaxException;

@Service
public class BinanceClientService {

    private WebSocketClient client;
    private final SimpMessagingTemplate messagingTemplate;

    @Autowired
    public BinanceClientService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;

        try {
            URI serverUri = new URI("wss://stream.binance.com:9443/ws");
            this.client = new WebSocketClient(serverUri) {
                @Override
                public void onOpen(ServerHandshake handshakedata) {
                    System.out.println("Binance WebSocket bağlantısı açıldı.");
                    subscribeToTrades();
                }

                @Override
                public void onMessage(String message) {
                    System.out.println("Binance'ten mesaj alındı: " + message);
                    messagingTemplate.convertAndSend("/topic/crypto-data", message);

                }

                @Override
                public void onClose(int code, String reason, boolean remote) {
                    System.out.println("Binance WebSocket bağlantısı kapandı: " + reason);
                }

                @Override
                public void onError(Exception ex) {
                    System.err.println("Binance WebSocket hatası: " + ex.getMessage());
                }
            };
            this.client.connect();
        } catch (URISyntaxException e) {
            e.printStackTrace();
        }
    }

    private void subscribeToTrades() {
        String subscriptionMessage = "{\"method\": \"SUBSCRIBE\", \"params\": [\"btcusdt@kline_1s\"], \"id\": 1}";
        client.send(subscriptionMessage);
        System.out.println("BTC/USDT trade akışına abone olundu.");
    }
}
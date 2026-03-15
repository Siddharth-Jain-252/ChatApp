import { useRef, useState, useCallback } from "react";
import { Client } from "@stomp/stompjs";
import { WS_CONFIG, MESSAGE_TYPES } from "../constants";

export function useWebSocket(onMessage) {
  const clientRef = useRef(null);
  const [connected, setConnected] = useState(false);

  const connect = useCallback(
    (username, lobbyId) => {
      const client = new Client({
        brokerURL: WS_CONFIG.BROKER_URL,
        reconnectDelay: 5000,
        onConnect: () => {
          setConnected(true);
          client.subscribe(WS_CONFIG.SUBSCRIBE_TOPIC, (frame) => {
            const msg = JSON.parse(frame.body);
            onMessage(msg);
          });

          // Announce joining
          client.publish({
            destination: `${WS_CONFIG.ADD_USER_DEST}/${lobbyId}`,
            body: JSON.stringify({
              sender: username,
              type: MESSAGE_TYPES.JOIN,
              content: "",
              lobbyId,
            }),
          });
        },
        onDisconnect: () => {
          setConnected(false);
        },
        onStompError: (frame) => {
          console.error("STOMP error", frame);
          setConnected(false);
        },
      });

      client.activate();
      clientRef.current = client;
    },
    [onMessage]
  );

  const disconnect = useCallback(() => {
    if (clientRef.current) {
      clientRef.current.deactivate();
      clientRef.current = null;
    }
    setConnected(false);
  }, []);

  const sendMessage = useCallback((message, lobbyId) => {
    if (clientRef.current?.connected) {
      clientRef.current.publish({
        destination: `${WS_CONFIG.SEND_MESSAGE_DEST}/${lobbyId}`,
        body: JSON.stringify(message),
      });
    }
  }, []);

  return { connected, connect, disconnect, sendMessage };
}
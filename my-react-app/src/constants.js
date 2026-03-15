export const MESSAGE_TYPES = {
  CHAT: "CHAT",
  JOIN: "JOIN",
  LEAVE: "LEAVE",
};

export const WS_CONFIG = {
  BROKER_URL: "ws://localhost:8081/ws",
  SUBSCRIBE_TOPIC: "/topic/messages",
  SEND_MESSAGE_DEST: "/app/chat/sendMessage",
  ADD_USER_DEST: "/app/chat/addUser",
};
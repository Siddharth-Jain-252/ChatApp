import { BrowserRouter, Routes, Route } from "react-router-dom";

import ChatRooms from "./pages/Chatrooms";
import Login from "./pages/LoginPage";
import Chat from "./pages/Chat";
import CreateChatroom from "./pages/CreateChatroom";
import Interests from "./pages/InterestPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<ChatRooms />} />

        <Route path="/login" element={<Login />} />
        
        <Route path="/chat" element={<Chat />} />

        <Route path="/createchatroom" element={<CreateChatroom />} />

        <Route path="/interests" element={<Interests />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
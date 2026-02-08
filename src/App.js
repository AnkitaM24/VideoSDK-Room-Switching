import { useState } from "react";
import RoomContainer from "./components/RoomContainer";
import "./App.css";

const ROOM_A = "Room-A";
const ROOM_B = "Room-B";

function App() {
  const [roomId, setRoomId] = useState(null);

  return (
    <div className="app">
      <h1>VideoSDK Room Switching Demo</h1>

      <div className="status">
        <strong>Current Room:</strong> {roomId || "Not Connected"}
      </div>

      <div className="controls">
        <button
          onClick={() => setRoomId(ROOM_A)}
          disabled={roomId === ROOM_A}
        >
          Join Room A
        </button>

        <button
          onClick={() => setRoomId(ROOM_B)}
          disabled={!roomId || roomId === ROOM_B}
        >
          Switch to Room B
        </button>
      </div>

      {roomId && <RoomContainer key={roomId} meetingId={roomId} />}

      <div className="relay">
        <h3>Media Relay</h3>
        <p>Status: OFF</p>
        <button disabled>Start Media Relay (Demo)</button>
      </div>
    </div>
  );
}

export default App;

import { ROOM_A, ROOM_B, TOKEN } from "../config";

const Controls = ({ joinRoom, switchRoom, startRelay }) => {
  return (
    <div>
      <button onClick={() => joinRoom(ROOM_A, TOKEN)}>
        Join Room A
      </button>

      <button onClick={() => switchRoom(ROOM_B, TOKEN)}>
        Switch to Room B
      </button>

      <button onClick={startRelay}>
        Start Media Relay
      </button>
    </div>
  );
};

export default Controls;

import Participant from "./Participant";

const RoomView = ({ room }) => {
  if (!room) {
    return (
      <div className="placeholder">
        Join a room to start video
      </div>
    );
  }

  return (
    <div className="video-grid">
      <div className="video-box">
        <h4>Local Participant (You)</h4>
        <Participant participant={room.localParticipant} />
      </div>

      <div className="video-box">
        <h4>Remote Participants</h4>
        {[...room.participants.values()].length === 0 ? (
          <div className="placeholder">No remote participants</div>
        ) : (
          [...room.participants.values()].map((p) => (
            <Participant key={p.id} participant={p} />
          ))
        )}
      </div>
    </div>
  );
};

export default RoomView;

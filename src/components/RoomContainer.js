import { useEffect } from "react";
import { useRoom } from "../hooks/useRoom";
import RoomView from "./RoomView";

const RoomContainer = ({ meetingId }) => {
  const { room, joinRoom } = useRoom();

  useEffect(() => {
    joinRoom(meetingId);
  }, [meetingId, joinRoom]); // ✅ fixed

  return <RoomView room={room} />;
};

export default RoomContainer;


import { useState, useRef } from "react";
import { createRoom } from "../services/videosdk";
import { VideoSDK } from "@videosdk.live/js-sdk";

const TOKEN = "c3d74923-2bc3-42f2-acc3-dbcc07f418f1";

export const useRoom = () => {
  const [room, setRoom] = useState(null);
  const tracksRef = useRef(null);
  const switchingRef = useRef(false);

  const initTracks = async () => {
    if (tracksRef.current) return tracksRef.current;

    VideoSDK.config(TOKEN);

    const audio = await VideoSDK.createMicrophoneAudioTrack({
      encoderConfig: "speech_standard",
    });

    const video = await VideoSDK.createCameraVideoTrack({
      encoderConfig: "h720p_w1280p",
    });

    tracksRef.current = { audio, video };
    return tracksRef.current;
  };

  const joinRoom = async (meetingId) => {
    if (switchingRef.current) return;

    const tracks = await initTracks();

    const newRoom = createRoom({
      meetingId,
      name: "Participant",
      tracks: [tracks.audio, tracks.video],
    });

    newRoom.join();
    setRoom(newRoom);
  };

  const switchRoom = async (meetingId) => {
    if (!room || switchingRef.current) return;

    switchingRef.current = true;

    // ✅ Leave safely (NO track destroy)
    room.leave();

    // ✅ Wait for SDK cleanup
    await new Promise((r) => setTimeout(r, 1000));

    setRoom(null);

    // ✅ Join new room using SAME tracks
    await joinRoom(meetingId);

    switchingRef.current = false;
  };

  return {
    room,
    joinRoom,
    switchRoom,
  };
};

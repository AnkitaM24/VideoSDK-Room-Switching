import { VideoSDK } from "@videosdk.live/js-sdk";

export const createRoom = ({ meetingId, name, tracks }) => {
  return VideoSDK.initMeeting({
    meetingId,
    name,
    micEnabled: true,
    webcamEnabled: true,
    customMicrophoneAudioTrack: tracks?.[0],
    customCameraVideoTrack: tracks?.[1]
  });
};

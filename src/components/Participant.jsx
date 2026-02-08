import { useEffect, useRef } from "react";

const Participant = ({ participant }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (participant?.webcamStream && videoRef.current) {
      videoRef.current.srcObject = new MediaStream([
        participant.webcamStream.track
      ]);
    }
  }, [participant]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      className="video"
    />
  );
};

export default Participant;

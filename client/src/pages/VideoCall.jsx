import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import Peer from "simple-peer";

const socket = io("https://rural-healthcare.onrender.com");

export default function VideoCall() {
  const { roomId } = useParams();
  const localVideo = useRef();
  const remoteVideo = useRef();

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((stream) => {
      localVideo.current.srcObject = stream;
      socket.emit("join-room", roomId);

      socket.on("user-connected", (userId) => {
        const peer = new Peer({ initiator: true, trickle: false, stream });
        peer.on("signal", (offer) => socket.emit("offer", { room: roomId, offer }));
        peer.on("stream", (remoteStream) => { remoteVideo.current.srcObject = remoteStream; });
        socket.on("answer", ({ answer }) => peer.signal(answer));
      });

      socket.on("offer", ({ offer }) => {
        const peer = new Peer({ initiator: false, trickle: false, stream });
        peer.signal(offer);
        peer.on("signal", (answer) => socket.emit("answer", { room: roomId, answer }));
        peer.on("stream", (remoteStream) => { remoteVideo.current.srcObject = remoteStream; });
      });
    });
  }, [roomId]);

  return (
    <div style={{ display: "flex", gap: 16, padding: 24 }}>
      <div>
        <p>You (Patient)</p>
        <video ref={localVideo} autoPlay muted style={{ width: 320, borderRadius: 12 }} />
      </div>
      <div>
        <p>Doctor</p>
        <video ref={remoteVideo} autoPlay style={{ width: 320, borderRadius: 12 }} />
      </div>
    </div>
  );
}
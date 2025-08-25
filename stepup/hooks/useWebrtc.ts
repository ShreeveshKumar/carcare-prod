// import { useRef, useState, useEffect } from 'react';
// import {
//   mediaDevices,
//   RTCPeerConnection,
//   RTCSessionDescription,
//   RTCIceCandidate,
//   MediaStream,
//   MediaStreamTrack,
// } from 'react-native-webrtc';

// import {
//   offersocket,
//   answersocket,
//   icecandidatesocket,
//   subscribeToEvent,
// } from '../config/socket';

// const config = {
//   iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
// };

// type PeerConnectionType = RTCPeerConnection | null;

// interface OfferPayload {
//   offer: RTCSessionDescriptionInit;
//   from: string;
// }

// interface AnswerPayload {
//   answer: RTCSessionDescriptionInit;
// }

// interface CandidatePayload {
//   candidate: RTCIceCandidateInit;
// }

// const useWebRTC = () => {
//   const [localStream, setLocalStream] = useState<MediaStream | null>(null);
//   const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
//   const peerConnection = useRef<PeerConnectionType>(null);

//   const createPeerConnection = (remoteSocketId: string) => {
//     peerConnection.current = new RTCPeerConnection(config);

//     (peerConnection.current as any).onicecandidate = (event: { candidate: any; }) => {
//       if (event.candidate) {
//         icecandidatesocket(event.candidate);
//       }
//     };

//     (peerConnection.current as any).ontrack = (event: { streams: any[]; }) => {
//       const stream = event.streams?.[0];
//       if (stream) {
//         setRemoteStream(stream);
//       }
//     };

//     if (localStream) {
//       localStream.getTracks().forEach((track: MediaStreamTrack) => {
//         peerConnection.current?.addTrack(track, localStream);
//       });
//     }
//   };

//   const startLocalStream = async () => {
//     const stream = await mediaDevices.getUserMedia({
//       audio: true,
//       video: true,
//     });
//     setLocalStream(stream);
//     return stream;
//   };

//   const makeCall = async (remoteSocketId: string) => {
//     createPeerConnection(remoteSocketId);
//     const offer = await peerConnection.current!.createOffer(remoteSocketId);
//     await peerConnection.current!.setLocalDescription(offer);
//     offersocket({ to: remoteSocketId, offer });
//   };

//   const handleOffer = async ({ offer, from }: OfferPayload) => {
//     createPeerConnection(from);
//     await peerConnection.current!.setRemoteDescription(
//       new RTCSessionDescription(offer as any)
//     );
//     const answer = await peerConnection.current!.createAnswer();
//     await peerConnection.current!.setLocalDescription(answer);
//     answersocket(from, answer);
//   };

//   const handleAnswer = async ({ answer }: AnswerPayload) => {
//     await peerConnection.current!.setRemoteDescription(
//       new RTCSessionDescription(answer as any)
//     );
//   };

//   const handleIceCandidate = async ({ candidate }: CandidatePayload) => {
//     try {
//       await peerConnection.current?.addIceCandidate(
//         new RTCIceCandidate(candidate)
//       );
//     } catch (err) {
//       console.error('Error adding ICE candidate:', err);
//     }
//   };

//   const endCall = () => {
//     peerConnection.current?.close();
//     peerConnection.current = null;
//     setRemoteStream(null);
//     setLocalStream(null);
//   };

//   useEffect(() => {
//     subscribeToEvent('offer', handleOffer);
//     subscribeToEvent('answer', handleAnswer);
//     subscribeToEvent('ice-candidate', handleIceCandidate);
//   }, []);

//   return {
//     localStream,
//     remoteStream,
//     startLocalStream,
//     makeCall,
//     endCall,
//   };
// };

// export default useWebRTC; 
// import React, { useEffect, useRef, useState } from 'react';
// import {
//     View,
//     Text,
//     Button,
//     StyleSheet,
// } from 'react-native';

// import {
//     mediaDevices,
//     MediaStream,
//     RTCPeerConnection,
//     RTCView,
//     RTCSessionDescription,
//     RTCIceCandidate,
// } from 'react-native-webrtc';

// import {
//     offersocket,
//     answersocket,
//     icecandidatesocket,
//     subscribeToEvent,
//     connectSocket,
//     disconnectSocket,
//     subscribeOnlineUsers
// } from './socket';

// const config: RTCConfiguration = {
//     iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
// };

// const WebRTCChat: React.FC = () => {
//     const [localStream, setLocalStream] = useState<MediaStream | null>(null);
//     const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
//     const [onlineUsers, setOnlineUsers] = useState<any[]>([]);
//     const [remoteSocketId, setRemoteSocketId] = useState<string | null>(null);

//     const peerConnection = useRef<RTCPeerConnection | null>(null);

//     // Subscribe to online users list
//     useEffect(() => {
//         const unsubscribe = subscribeOnlineUsers(setOnlineUsers);
//         return () => unsubscribe();
//     }, []);

//     // Socket + Stream setup
//     useEffect(() => {
//         connectSocket();
//         startLocalStream();
//         setupSocketListeners();

//         return () => {
//             disconnectSocket();
//             peerConnection.current?.close();
//         };
//     }, []);

//     const startLocalStream = async () => {
//         const stream = await mediaDevices.getUserMedia({ audio: true, video: true });
//         setLocalStream(stream);
//     };

//     const createPeerConnection = () => {
//         peerConnection.current = new RTCPeerConnection(config);

//         (peerConnection.current as any).onicecandidate = (event: { candidate: any; }) => {
//             if (event.candidate) {
//                 icecandidatesocket(event.candidate);
//             }
//         };

//         (peerConnection.current as any).ontrack = (event: { streams: React.SetStateAction<MediaStream | null>[]; }) => {
//             setRemoteStream(event.streams[0]);
//         };

//         localStream?.getTracks().forEach((track) => {
//             peerConnection.current?.addTrack(track, localStream);
//         });
//     };

//     const handleStartCall = async (targetSocketId: string) => {
//         setRemoteSocketId(targetSocketId);
//         createPeerConnection();

//         const offer = await peerConnection.current!.createOffer(targetSocketId);
//         await peerConnection.current!.setLocalDescription(offer);

//         offersocket({ to: targetSocketId, sdp: offer });
//     };

//     const handleOffer = async ({ offer, from }: { offer: any; from: string }) => {
//         setRemoteSocketId(from);
//         if (!peerConnection.current) createPeerConnection();

//         await peerConnection.current!.setRemoteDescription(new RTCSessionDescription(offer));
//         const answer = await peerConnection.current!.createAnswer();
//         await peerConnection.current!.setLocalDescription(answer);

//         answersocket(from, answer);
//     };

//     const handleAnswer = async ({ answer }: { answer: any }) => {
//         await peerConnection.current?.setRemoteDescription(new RTCSessionDescription(answer));
//     };

//     const handleIceCandidate = async ({ candidate }: { candidate: any }) => {
//         try {
//             await peerConnection.current?.addIceCandidate(new RTCIceCandidate(candidate));
//         } catch (err) {
//             console.error('❌ Error adding ICE candidate:', err);
//         }
//     };

//     const setupSocketListeners = () => {
//         subscribeToEvent('offer', handleOffer);
//         subscribeToEvent('answer', handleAnswer);
//         subscribeToEvent('ice-candidate', handleIceCandidate);
//     };

//     return (
//         <View style={styles.container}>
//             <Text style={styles.title}>React Native WebRTC</Text>

//             {localStream && (
//                 <RTCView
//                     streamURL={localStream.toURL()}
//                     style={styles.stream}
//                     objectFit="cover"
//                 />
//             )}

//             {remoteStream && (
//                 <RTCView
//                     streamURL={remoteStream.toURL()}
//                     style={[styles.stream, { marginTop: 10 }]}
//                     objectFit="cover"
//                 />
//             )}

//             {onlineUsers.map((user) => (
//                 <Button
//                     key={user.socketId}
//                     title={`Call ${user.username || user.userId}`}
//                     onPress={() => handleStartCall(user.socketId)}
//                 />
//             ))}
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         paddingTop: 60,
//         backgroundColor: '#000',
//         alignItems: 'center',
//     },
//     title: {
//         color: '#fff',
//         fontSize: 20,
//         marginBottom: 20,
//     },
//     stream: {
//         width: 200,
//         height: 300,
//         backgroundColor: '#333',
//     },
// });

// export default WebRTCChat;

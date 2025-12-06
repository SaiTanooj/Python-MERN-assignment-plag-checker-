import React, { createContext, useContext, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import { useAuthContext } from "./AuthContext";
const SocketContext = createContext();
export const SocketProvider = ({ children }) => {
console.log("SocketProvider rendered");
const { token } = useAuthContext();
const socketRef = useRef(null);
useEffect(() => {
console.log("SocketProvider useEffect: token", token);
if (token) {
socketRef.current = io(import.meta.env.VITE_API_URL || "http:
auth: { token }
});
socketRef.current.on("connect", () => {
console.log("socket connected:", socketRef.current.id);
});
socketRef.current.on("disconnect", () => {
console.log("socket disconnected");
});
return () => {
socketRef.current.disconnect();
};
}
}, [token]);
return <SocketContext.Provider value={socketRef.current}>{children}</SocketContext.Provider>;
};
export const useSocket = () => useContext(SocketContext);
import { useEffect, useState } from "react";
import * as signalR from "@microsoft/signalr";

function DashboardPage() {
  const [studentCount, setStudentCount] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState("Connecting...");

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:8080/hub/studentCount")
      .withAutomaticReconnect()
      .build();

    connection.on("ReceiveCount", (count) => {
      setStudentCount(count);
    });

    connection.start()
      .then(() => {
        setConnectionStatus("Connected");
      })
      .catch((err) => {
        console.error("Connection error:", err);
        setConnectionStatus("Disconnected");
      });

    return () => {
      connection.stop();
    };
  }, []);

  return (
    <div className="p-8">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-8 max-w-sm w-full">
        <h2 className="text-white text-lg font-semibold mb-4">Total Students</h2>
        <div className="bg-white rounded-lg p-6 text-center">
          <p className="text-5xl font-bold text-blue-600">{studentCount}</p>
        </div>
        <div className="text-white text-sm mt-4 text-center">
          Status: {connectionStatus}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;

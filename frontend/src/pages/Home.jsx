import { useState } from "react";
import ComplaintForm from "../components/ComplaintForm";
import History from "../components/History";

export default function Home() {
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => {
    setRefresh(!refresh); // 🔥 toggles
  };

  return (
    <div>
      <h1>Complaint AI System</h1>

      <ComplaintForm onSuccess={triggerRefresh} />
      <History refresh={refresh} />
    </div>
  );
}
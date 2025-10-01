"use client";
import { useState, useEffect } from "react";

export default function ClientProfile() {
  const [client, setClient] = useState<any>(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setClient(user);
  }, []);

  const handleUpdate = async () => {
    const res = await fetch("/api/client/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(client),
    });
    const data = await res.json();
    alert("Perfil actualizado");
    setClient(data);
  };

  if (!client) return <p>Cargando...</p>;

  return (
    <div className="p-4">
      <input value={client.companyName} onChange={e => setClient({ ...client, companyName: e.target.value })} />
      <input value={client.projectName} onChange={e => setClient({ ...client, projectName: e.target.value })} />
      <input value={client.profilePic || ""} onChange={e => setClient({ ...client, profilePic: e.target.value })} />
      <textarea value={client.projectDesc} onChange={e => setClient({ ...client, projectDesc: e.target.value })} />
      <button onClick={handleUpdate}>Actualizar</button>
    </div>
  );
}

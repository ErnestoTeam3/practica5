"use client";
import { useState, useEffect } from "react";

export default function FreelancerProfile() {
  const [freelancer, setFreelancer] = useState<any>(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setFreelancer(user);
  }, []);

  const handleUpdate = async () => {
    const res = await fetch("/api/freelancer/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(freelancer),
    });
    const data = await res.json();
    alert("Perfil actualizado");
    setFreelancer(data);
  };

  if (!freelancer) return <p>Cargando...</p>;

  return (
    <div className="p-4">
      <input value={freelancer.name} onChange={e => setFreelancer({ ...freelancer, name: e.target.value })} />
      <input value={freelancer.profilePic || ""} onChange={e => setFreelancer({ ...freelancer, profilePic: e.target.value })} />
      <textarea value={freelancer.skills} onChange={e => setFreelancer({ ...freelancer, skills: e.target.value })} />
      <button onClick={handleUpdate}>Actualizar</button>
    </div>
  );
}

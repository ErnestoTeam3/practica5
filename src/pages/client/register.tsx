"use client";
import { useState } from "react";

export default function ClientRegister() {
  const [form, setForm] = useState({ companyName: "", projectName: "", profilePic: "", projectDesc: "", email: "", password: "" });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await fetch("/api/client/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert("Cliente registrado: " + JSON.stringify(data));
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-2">
      <input placeholder="Nombre empresa" onChange={e => setForm({ ...form, companyName: e.target.value })} />
      <input placeholder="Proyecto" onChange={e => setForm({ ...form, projectName: e.target.value })} />
      <input placeholder="Foto perfil (URL)" onChange={e => setForm({ ...form, profilePic: e.target.value })} />
      <textarea placeholder="Descripción proyecto" onChange={e => setForm({ ...form, projectDesc: e.target.value })} />
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Contraseña" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Registrar</button>
    </form>
  );
}

"use client";
import { useState } from "react";

export default function RegisterFreelancer() {
  const [form, setForm] = useState({ name: "", skills: "", email: "", password: "" });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await fetch("/api/freelancer/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (data.error) return alert(data.error);

    alert("Freelancer registrado con éxito!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-2">
      <input
        placeholder="Nombre"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Skills"
        onChange={(e) => setForm({ ...form, skills: e.target.value })}
      />
      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Contraseña"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit">Registrar Freelancer</button>
    </form>
  );
}

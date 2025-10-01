"use client";
import { useState } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", role: "client" });
  const router = useRouter();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (data.error) return alert(data.error);

    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("role", data.role);

    router.push(`/${data.role}/profile`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-2">
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Contraseña" onChange={e => setForm({ ...form, password: e.target.value })} />
      <select onChange={e => setForm({ ...form, role: e.target.value })}>
        <option value="client">Cliente</option>
        <option value="freelancer">Freelancer</option>
      </select>
      <button type="submit">Iniciar sesión</button>
    </form>
  );
}

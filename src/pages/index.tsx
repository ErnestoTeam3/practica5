// src/pages/index.tsx
import Link from "next/link";


export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
      {/* Fondo degradado con overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      {/* Contenido */}
      <main className="relative z-10 flex flex-col items-center justify-center space-y-8">
        <h1 className="text-5xl font-extrabold drop-shadow-lg">
          Plataforma Freelancers
        </h1>
        <p className="text-lg text-gray-200 max-w-md text-center">
          Conecta clientes con los mejores freelancers. Regístrate o inicia sesión
          para empezar a colaborar.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/login">
            <button className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-2xl shadow-lg transform hover:scale-105 transition-all">
              Iniciar Sesión
            </button>
          </Link>
          <Link href="/client/register">
            <button className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-2xl shadow-lg transform hover:scale-105 transition-all">
              Registrar Cliente
            </button>
          </Link>
          <Link href="/freelancer/register">
            <button className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-2xl shadow-lg transform hover:scale-105 transition-all">
              Registrar Freelancer
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}

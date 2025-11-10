"use client";
import api from "@/api/fetchData";
import { useState, useEffect } from "react";
import type { User } from "@/types/user";

export default function Home() {
  const [loading, setloading] = useState(false);
  const [products, setProducts] = useState<User[]>([]);

  useEffect(() => {
    const getProducts = async () => {
      setloading(true);
      try {
        const response = await api.get("/users");
        setProducts(response.data);
      } catch (err) {
        console.error;
      } finally {
        setloading(false);
      }
    };
    getProducts();
  }, []);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-center">Teste API</h1>

      {loading && <p>Carregando...</p>}

      {products.map((user, index) => (
        <div key={index} className="flex flex-col items-center">
          <span>{user.name}</span>
          <span>{user.username}</span>
          <span>{user.email}</span>
        </div>
      ))}
    </div>
  );
}

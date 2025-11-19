import dynamic from "next/dynamic";

const Cardapio = dynamic(
  () => import("cardapio/Cardapio").then((mod) => mod.default || mod),
  { ssr: false }
);

const Pedido = dynamic(
  () => import("pedido/Pedido").then((mod) => mod.default || mod),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <div className="p-8 bg-red-950 ">
        <h1 className="text-5xl  mb-4 text-center text-white font-[Open_Sans]">
          Cantina Nonna Stéphannie
        </h1>
      </div>

      <main className="flex flex-col justify-evenly lg:flex-row">
        <hr />
        <Cardapio />
        <hr />
        <Pedido />
      </main>
      <footer className="p-4 bg-red-950 text-center text-white font-[Open_Sans] font-weight">
        Cantina Nonna Stéphannie - Todos os direitos reservados © 2025
      </footer>
    </>
  );
}

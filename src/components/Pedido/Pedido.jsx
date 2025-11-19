import React, { useEffect, useState } from "react";
import styles from "./Pedido.module.css";

export default function Pedido() {
    const [itens, setItens] = useState([]);

    useEffect(() => {
        function handleAdicionarAoPedido(event) {
            setItens((prevItens) => [...prevItens, event.detail.nome]);
        }

        window.addEventListener("adicionarAoPedido", handleAdicionarAoPedido);

        return () => {
            window.removeEventListener("adicionarAoPedido", handleAdicionarAoPedido);
        };
    }, []);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Pedidos</h1>
            <div className={styles.card}>
                {itens.length === 0 ? (
                    <span>Nenhum item no pedido.</span>
                ) : (
                    itens.map((item, index) => <li key={index}>{item}</li>)
                )}
            </div>
        </div>
    );
}
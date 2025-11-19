import styles from './Cardapio.module.css';

export default function Cardapio() {
    
    const menuItens = [
        { id: 1, nome: 'Bruschetta', preco: 25.00, descricao: 'Deliciosa brusqueta com tomates frescos, manjericão e azeite de oliva.'},
        { id: 2, nome: 'Penne ao Pesto ', preco: 55.00, descricao: 'Massa penne servida com um molho pesto feito de manjericão fresco, pinhões e queijo parmesão.' },
        { id: 3, nome: 'Gnocci a Bolonhesa', preco: 55.00, descricao: 'Nhoque artesanal servido com um rico molho à bolonhesa, preparado com carne moída e tomates frescos.' },
        { id: 3, nome: 'Lasanha 4 Queijos', preco: 55.00, descricao:  'Lasanha cremosa feita com uma mistura de quatro queijos deliciosos.' },
        { id: 3, nome: 'Spaghetti Carbonara', preco: 55.00, descricao: 'Espaguete servido com um molho cremoso de ovos, queijo parmesão, pancetta e pimenta preta.' },
    ];
 
    return (
     <div className={styles.container}>
     
        <h1 className={styles.title}>Cardápio</h1>
            
            <div className={styles.card}>
                {menuItens.map(item => (
                    <div key={item.id} className={styles.item}>
                        <span className={styles.nome_item}>{item.nome}</span>
                        <span> {item.descricao ? `- ${item.descricao}` : ''} </span>
                        
                            <button className={styles.button}
                                onClick={(e) => {
                                e.preventDefault();
                                window.dispatchEvent(new CustomEvent('adicionarAoPedido', { detail: item }));}}> Adicionar ao pedido
                            </button>
                
                    </div>
           
            ))}
        </div>
    </div>
  );
}
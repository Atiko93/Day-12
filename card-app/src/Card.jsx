 import styles from './Card.module.css';
function Card({product}) {
   
    return (
        <div className={styles.card}>
            <h2>{product.title}</h2>
            <img src={product.image} alt={product.title}
      />
      <p>{product.price} тенге</p>
      <p>{product.description}</p>
        </div>
    );
}

export default Card;
 
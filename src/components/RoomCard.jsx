import { Link } from 'react-router-dom';
import styles from './RoomCard.module.css';

/**
 * @param {{ room: { id: number, title: string, price: number, location: string, image_url: string, status: string } }} props
 */
export default function RoomCard({ room }) {
  return (
    <div className={styles.card}>
      <img
        src={room.image_url || 'https://placehold.co/400x220?text=No+Image'}
        alt={room.title}
        className={styles.image}
      />
      <div className={styles.body}>
        <span className={`${styles.badge} ${room.status === 'available' ? styles.available : styles.unavailable}`}>
          {room.status}
        </span>
        <h3 className={styles.title}>{room.title}</h3>
        <p className={styles.location}>📍 {room.location}</p>
        <p className={styles.price}>₱{Number(room.price).toLocaleString()} / month</p>
        <Link to={`/rooms/${room.id}`} className={styles.btn}>View Details</Link>
      </div>
    </div>
  );
}

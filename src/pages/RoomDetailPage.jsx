import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRoom } from '../api/rooms';
import styles from './RoomDetailPage.module.css';

export default function RoomDetailPage() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRoom() {
      try {
        const res = await getRoom(id);
        setRoom(res.data.data);
      } catch {
        setError('Room not found.');
      } finally {
        setLoading(false);
      }
    }
    fetchRoom();
  }, [id]);

  if (loading) return <p className={styles.state}>Loading...</p>;
  if (error)   return <p className={styles.state}>{error}</p>;

  return (
    <div className={styles.container}>
      <Link to="/rooms" className={styles.back}>← Back to Rooms</Link>
      <img
        src={room.image_url || 'https://placehold.co/800x400?text=No+Image'}
        alt={room.title}
        className={styles.image}
      />
      <div className={styles.details}>
        <span className={`${styles.badge} ${room.status === 'available' ? styles.available : styles.unavailable}`}>
          {room.status}
        </span>
        <h1>{room.title}</h1>
        <p className={styles.location}>📍 {room.location}</p>
        <p className={styles.price}>₱{Number(room.price).toLocaleString()} / month</p>
        <p className={styles.description}>{room.description}</p>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { getRooms } from '../api/rooms';
import RoomCard from '../components/RoomCard';
import styles from './RoomsPage.module.css';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchRooms() {
      try {
        const res = await getRooms();
        setRooms(res.data.data);
      } catch {
        setError('Failed to load rooms.');
      } finally {
        setLoading(false);
      }
    }
    fetchRooms();
  }, []);

  if (loading) return <p className={styles.state}>Loading rooms...</p>;
  if (error)   return <p className={styles.state}>{error}</p>;

  return (
    <div className={styles.container}>
      <h1>Available Rooms</h1>
      {rooms.length === 0 ? (
        <p className={styles.state}>No rooms available yet.</p>
      ) : (
        <div className={styles.grid}>
          {rooms.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>
      )}
    </div>
  );
}

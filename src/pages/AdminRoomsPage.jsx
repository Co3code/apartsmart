import { useEffect, useState } from 'react';
import { getRooms, createRoom, updateRoom, deleteRoom } from '../api/rooms';
import styles from './AdminRoomsPage.module.css';

const EMPTY_FORM = { title: '', description: '', price: '', location: '', image_url: '', status: 'available' };

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { fetchRooms(); }, []);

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

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleEdit(room) {
    setEditingId(room.id);
    setForm({
      title: room.title,
      description: room.description,
      price: room.price,
      location: room.location,
      image_url: room.image_url || '',
      status: room.status,
    });
  }

  function handleCancel() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (editingId) {
        await updateRoom(editingId, form);
      } else {
        await createRoom(form);
      }
      handleCancel();
      await fetchRooms();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save room.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this room?')) return;
    try {
      await deleteRoom(id);
      await fetchRooms();
    } catch {
      setError('Failed to delete room.');
    }
  }

  return (
    <div className={styles.container}>
      <h1>Admin — Manage Rooms</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Room' : 'Add New Room'}</h2>
        {error && <p className={styles.error}>{error}</p>}
        <input name="title"       placeholder="Title"       value={form.title}       onChange={handleChange} required />
        <input name="location"    placeholder="Location"    value={form.location}    onChange={handleChange} required />
        <input name="price"       placeholder="Price"       value={form.price}       onChange={handleChange} type="number" min="1" required />
        <input name="image_url"   placeholder="Image URL (optional)" value={form.image_url} onChange={handleChange} />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required rows={4} />
        <div className={styles.actions}>
          <button type="submit" disabled={saving}>{saving ? 'Saving...' : editingId ? 'Update Room' : 'Add Room'}</button>
          {editingId && <button type="button" onClick={handleCancel} className={styles.cancel}>Cancel</button>}
        </div>
      </form>

      {loading ? <p>Loading rooms...</p> : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Location</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id}>
                <td>{room.title}</td>
                <td>{room.location}</td>
                <td>₱{Number(room.price).toLocaleString()}</td>
                <td>{room.status}</td>
                <td>
                  <button onClick={() => handleEdit(room)} className={styles.editBtn}>Edit</button>
                  <button onClick={() => handleDelete(room.id)} className={styles.deleteBtn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

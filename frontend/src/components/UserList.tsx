import  { useEffect } from 'react';
import type { FC } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux.ts';
import { fetchUsers, deleteUser } from '../store/slices/userSlice.ts';

const UserList: FC = () => {
    const dispatch = useAppDispatch();
    const { users, loading, error } = useAppSelector((state) => state.users);

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    const handleDelete = (id: string) => {
        dispatch(deleteUser(id));
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            {users.length === 0 ? (
                <p>No users found.</p>
            ) : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {users.map((user) => (
                        <li key={user.id} style={{ marginBottom: '10px', border: '1px solid #ccc', padding: '10px' }}>
                            <span>{user.name} ({user.email})</span>
                            <button onClick={() => handleDelete(user.id)} style={{ marginLeft: '10px' }}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default UserList;

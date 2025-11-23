import  { useState } from 'react';
import type { FormEvent, FC } from 'react';
import { useAppDispatch } from '../hooks/redux.ts';
import { createUser } from '../store/slices/userSlice.ts';

const UserForm: FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const dispatch = useAppDispatch();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (name && email) {
            dispatch(createUser({ name, email }));
            setName('');
            setEmail('');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{ marginRight: '10px' }}
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ marginRight: '10px' }}
            />
            <button type="submit">Add User</button>
        </form>
    );
};

export default UserForm;

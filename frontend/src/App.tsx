import type { FC } from 'react';
import UserForm from './components/UserForm.tsx';
import UserList from './components/UserList.tsx';

const App: FC = () => {
    return (
        <div>
            <h1>Full Stack TypeScript App</h1>
            <p>A simple application to manage users.</p>
            <UserForm />
            <UserList />
        </div>
    );
};

export default App;

import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { isAdmin } from '../../lib/adminContent';
import { describeError } from './errors';
import AdminLogin from './AdminLogin';
import AdminPanel from './AdminPanel';

const Message = ({ children }) => (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 p-6 text-center text-gray-300">{children}</main>
);

/** Shows the sign-in form, or the panel once the admin is signed in. */
const Admin = () => {
    const [state, setState] = useState({ status: 'loading' });

    useEffect(() => {
        document.title = 'Intellirev admin';
        return onAuthStateChanged(auth, async (user) => {
            if (!user) {
                setState({ status: 'signed-out' });
                return;
            }
            setState({ status: 'loading' });
            try {
                setState({ status: (await isAdmin()) ? 'admin' : 'refused', email: user.email });
            } catch (error) {
                setState({ status: 'failed', message: describeError(error) });
            }
        });
    }, []);

    if (state.status === 'admin') return <AdminPanel email={state.email} />;
    if (state.status === 'signed-out') return <AdminLogin />;
    if (state.status === 'loading') return <Message>Loading…</Message>;
    return (
        <Message>
            <p>{state.status === 'refused' ? `${state.email} isn't the admin account for this site.` : state.message}</p>
            <button onClick={() => signOut(auth)} className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10">
                Sign out
            </button>
        </Message>
    );
};

export default Admin;

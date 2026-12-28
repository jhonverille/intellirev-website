import { useState } from 'react';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { describeError } from './errors';
import Field from './Field';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState(null);
    const [busy, setBusy] = useState(false);

    const run = async (action) => {
        setBusy(true);
        setMessage(null);
        try {
            setMessage(await action());
        } catch (error) {
            setMessage({ error: describeError(error) });
        } finally {
            setBusy(false);
        }
    };

    const signIn = (event) => {
        event.preventDefault();
        run(async () => {
            await signInWithEmailAndPassword(auth, email.trim(), password);
            return null;
        });
    };

    const resetPassword = () => {
        if (!email.trim()) {
            setMessage({ error: 'Type your email first, then choose "Forgot password?" again.' });
            return;
        }
        run(async () => {
            await sendPasswordResetEmail(auth, email.trim());
            return { text: 'If that email has an account, a link to set a new password is on its way.' };
        });
    };

    return (
        <main className="flex min-h-dvh items-center justify-center p-6">
            <form onSubmit={signIn} className="glass w-full max-w-md space-y-6 rounded-3xl p-8">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Intellirev admin</h1>
                    <p className="mt-2 text-sm text-gray-400">Sign in to edit the site.</p>
                </div>
                <Field field={{ label: 'Email', type: 'email', required: true }} value={email} onChange={setEmail} />
                <Field field={{ label: 'Password', type: 'password', required: true }} value={password} onChange={setPassword} />
                {message && (
                    <p role="alert" className={`text-sm ${message.error ? 'text-red-400' : 'text-green-400'}`}>
                        {message.error ?? message.text}
                    </p>
                )}
                <button disabled={busy} className="w-full rounded-full bg-orange-500 py-3 font-bold text-black hover:bg-orange-400 disabled:opacity-60">
                    {busy ? 'One moment…' : 'Sign in'}
                </button>
                <button type="button" disabled={busy} onClick={resetPassword} className="block w-full text-center text-sm text-gray-400 underline hover:text-white">
                    Forgot password?
                </button>
            </form>
        </main>
    );
};

export default AdminLogin;

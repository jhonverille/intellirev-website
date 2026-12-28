/** Turns Firebase errors into something useful to read. */
export const describeError = (error) => {
    switch (error.code) {
        case 'permission-denied':
            return "This account isn't allowed to make changes. Sign out and use your admin account.";
        case 'unavailable':
        case 'auth/network-request-failed':
            return "Couldn't reach the server. Check your internet connection and try again.";
        case 'auth/invalid-credential':
        case 'auth/invalid-email':
        case 'auth/user-not-found':
        case 'auth/wrong-password':
            return "That email and password don't match. Try again, or reset your password.";
        case 'auth/too-many-requests':
            return 'Too many tries. Wait a few minutes, or reset your password.';
        default:
            return error.message || 'Something went wrong. Try again.';
    }
};

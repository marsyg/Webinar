import { onAuthenticateUser } from '@/actions/auth';
import { redirect } from 'next/navigation';
export const dynamic = 'force-dynamic';

const AuthCallbackPage = async () => {
  const auth = await onAuthenticateUser();
  if (auth.status === 200 || auth.status === 201) {
    redirect('/home');
  } else if (auth.status === 400 || auth.status === 500) {
    redirect('/');
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/30 px-4'>
      <div className='w-full max-w-md rounded-2xl border border-border/70 bg-card/80 p-6 text-center shadow-lg backdrop-blur'>
        <div className='mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary' />
        <h1 className='text-xl font-semibold text-foreground'>Signing you in</h1>
        <p className='text-sm text-muted-foreground mt-1'>Hold tight while we finalize your session.</p>
      </div>
    </div>
  );
}
export default AuthCallbackPage;
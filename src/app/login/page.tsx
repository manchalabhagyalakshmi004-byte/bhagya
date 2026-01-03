import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthCard } from '@/app/components/AuthCard';

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome Back"
      description="Enter your credentials to access your account."
    >
      <form className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="name@example.com" required />
        </div>
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-sm text-primary hover:underline">
                    Forgot password?
                </Link>
            </div>
          <Input id="password" type="password" required />
        </div>
        <Button type="submit" className="w-full" asChild>
            <Link href="/dashboard">Sign In</Link>
        </Button>
        <div className="text-center text-sm text-gray-500">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </div>
      </form>
    </AuthCard>
  );
}

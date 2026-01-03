import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthCard } from '@/app/components/AuthCard';

export default function AdminLoginPage() {
  return (
    <AuthCard
      title="Admin Access"
      description="Sign in to manage your organization's queues."
    >
      <form className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="admin@example.com" required defaultValue="admin@queueease.com" />
        </div>
        <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required defaultValue="password" />
        </div>
        <Button type="submit" className="w-full" asChild>
            <Link href="/admin/dashboard">Sign In as Admin</Link>
        </Button>
         <div className="text-center text-sm text-gray-500">
          Not an admin?{' '}
          <Link href="/login" className="font-medium text-primary hover:underline">
            User sign in
          </Link>
        </div>
      </form>
    </AuthCard>
  );
}

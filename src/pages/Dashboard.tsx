import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/layouts/contexts/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const displayName = user ? `${user.first_name} ${user.last_name}`.trim() : 'there';

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>Welcome back, {displayName}.</p>
          {user && (
            <p className="text-sm text-zinc-500">
              {user.email} · {user.role}
            </p>
          )}
          <Link to="/example" className="inline-block text-sm underline">
            Open example feature
          </Link>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Practice stats</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-500">Practice analytics will appear here when those APIs are available.</p>
        </CardContent>
      </Card>
    </div>
  );
}

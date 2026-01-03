import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Hospital, Banknote, Building } from 'lucide-react';
import { organizations, queues } from '@/lib/data';

function getCategoryIcon(category: string) {
  switch (category) {
    case 'Hospital':
      return <Hospital className="h-8 w-8 text-primary" />;
    case 'Bank':
      return <Banknote className="h-8 w-8 text-primary" />;
    case 'Service Center':
      return <Building className="h-8 w-8 text-primary" />;
    default:
      return null;
  }
}

export default function DashboardPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
      </div>
      <div className="flex flex-col gap-8">
        <div>
            <h2 className="text-xl font-semibold mb-4">Choose a Service</h2>
            <p className="text-muted-foreground mb-6">Select an organization to view and join available queues.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {organizations.map((org) => {
            const orgQueues = queues.filter((q) => q.organizationId === org.id);
            const totalUsers = orgQueues.reduce((sum, q) => sum + q.userCount, 0);

            return (
              <Link href={`/queues/${org.id}`} key={org.id} className="group">
                <Card className="flex flex-col h-full hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="relative h-40 w-full mb-4">
                      <Image
                        src={org.imageUrl}
                        alt={org.name}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-t-lg"
                        data-ai-hint={org.imageHint}
                      />
                    </div>
                    <CardTitle className="flex items-center gap-3">
                      {getCategoryIcon(org.category)}
                      <span>{org.name}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">
                      {orgQueues.length} active queues with approximately {totalUsers} people waiting.
                    </p>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center text-primary font-semibold">
                    <span>View Queues</span>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

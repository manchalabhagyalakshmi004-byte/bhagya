import Link from 'next/link';
import { organizations, queues as allQueues } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Clock, LogIn } from 'lucide-react';

export default function OrganizationQueuesPage({ params }: { params: { organizationId: string } }) {
  const organization = organizations.find((o) => o.id === params.organizationId);
  const queues = allQueues.filter((q) => q.organizationId === params.organizationId);

  if (!organization) {
    notFound();
  }

  // A placeholder appointment ID. In a real app, this would be generated upon joining.
  const exampleAppointmentId = "apt-1";

  return (
    <>
      <div className="flex items-center gap-4 mb-6">
         <Link href="/dashboard">
            <Button variant="outline" size="icon" className="h-7 w-7">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                <span className="sr-only">Back</span>
            </Button>
        </Link>
        <h1 className="text-lg font-semibold md:text-2xl">{organization.name} - Available Queues</h1>
      </div>
      
      {queues.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {queues.map((queue) => {
            const estimatedWaitTime = queue.userCount * queue.averageServiceTime;

            return (
              <Card key={queue.id}>
                <CardHeader>
                  <CardTitle>{queue.name}</CardTitle>
                  <CardDescription>Join the queue to get your token.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Users className="h-5 w-5" />
                    <span><strong className="text-foreground">{queue.userCount} people</strong> waiting in line</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    <span>Avg. wait time: <strong className="text-foreground">~{estimatedWaitTime} mins</strong></span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" asChild>
                    <Link href={`/appointment/${exampleAppointmentId}`}>
                      <LogIn className="mr-2 h-4 w-4" /> Join Queue
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
            <p className="text-muted-foreground">No active queues for this organization at the moment.</p>
        </div>
      )}
    </>
  );
}

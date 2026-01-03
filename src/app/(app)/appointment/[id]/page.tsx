import Link from 'next/link';
import { appointments, queues, users, organizations } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Clock, User, Users, ChevronLeft, Bell, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import CountdownTimer from './_components/CountdownTimer';

function getStatusVariant(status: Appointment['status']): "default" | "secondary" | "destructive" | "outline" {
    switch (status) {
        case 'serving': return 'default';
        case 'next': return 'outline';
        case 'waiting': return 'secondary';
        case 'completed':
        case 'cancelled':
        case 'skipped':
            return 'secondary';
        default: return 'secondary';
    }
}
function getStatusColor(status: Appointment['status']) {
    switch (status) {
        case 'serving': return 'bg-accent text-accent-foreground';
        case 'next': return 'bg-yellow-500 text-white';
        case 'waiting': return 'bg-blue-500 text-white';
        case 'completed': return 'bg-gray-500 text-white';
        case 'skipped':
        case 'cancelled':
            return 'bg-red-500 text-white';
        default: return 'bg-gray-400 text-white';
    }
}

export default function AppointmentPage({ params }: { params: { id: string } }) {
  const appointment = appointments.find((a) => a.id === params.id);
  if (!appointment) notFound();

  const queue = queues.find((q) => q.id === appointment.queueId);
  if (!queue) notFound();

  const organization = organizations.find(o => o.id === queue.organizationId);
  if (!organization) notFound();

  const queuePosition = Math.max(0, appointment.tokenNumber - queue.currentServingToken);
  const estimatedWaitTimeSeconds = Math.max(0, (queuePosition -1) * queue.averageServiceTime * 60);
  const joinDate = new Date(appointment.joinTime);

  return (
    <div className="max-w-4xl mx-auto">
      <Link href={`/queues/${organization.id}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ChevronLeft className="w-4 h-4" />
        Back to Queues
      </Link>
      
      <Card className="w-full bg-white shadow-lg">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl">{organization.name}</CardTitle>
              <CardDescription>{queue.name}</CardDescription>
            </div>
            <Badge className={`text-sm px-4 py-2 capitalize ${getStatusColor(appointment.status)}`}>
              {appointment.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center justify-center p-8 bg-primary/5 rounded-lg text-center">
              <p className="text-muted-foreground">Your Token Number</p>
              <p className="text-7xl font-bold text-primary">{appointment.tokenNumber}</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <User className="w-6 h-6 text-primary"/>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Live Queue Position</p>
                  <p className="text-lg font-semibold">{queuePosition > 0 ? `You are ${queuePosition}${queuePosition === 1 ? 'st' : queuePosition === 2 ? 'nd' : queuePosition === 3 ? 'rd' : 'th'} in queue` : "You are being served"}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Users className="w-6 h-6 text-primary"/>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Currently Serving</p>
                  <p className="text-lg font-semibold">{queue.currentServingToken}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Clock className="w-6 h-6 text-primary"/>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Joined At</p>
                  <p className="text-lg font-semibold">{joinDate.toLocaleTimeString()}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t pt-8">
            {appointment.status === 'waiting' && queuePosition > 1 && (
              <CountdownTimer initialSeconds={estimatedWaitTimeSeconds} />
            )}
            
            {appointment.status === 'next' && (
              <div className="text-center p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
                <Bell className="w-8 h-8 mx-auto text-yellow-600 mb-2"/>
                <h3 className="text-xl font-bold text-yellow-800">You are next!</h3>
                <p className="text-yellow-700">Please prepare to proceed to the counter.</p>
              </div>
            )}
            
            {appointment.status === 'serving' && (
               <div className="text-center p-4 bg-accent/20 border border-accent rounded-lg">
                <h3 className="text-xl font-bold text-accent-foreground">Now Serving</h3>
                <p className="">Please proceed to the counter.</p>
              </div>
            )}

             {appointment.status === 'waiting' && queuePosition === 1 && (
              <div className="text-center p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
                <Bell className="w-8 h-8 mx-auto text-yellow-600 mb-2"/>
                <h3 className="text-xl font-bold text-yellow-800">You are next!</h3>
                <p className="text-yellow-700">Please prepare to proceed to the counter.</p>
              </div>
            )}
          </div>

           <div className="mt-6 text-center">
            <Button variant="destructive" size="sm">
                <AlertTriangle className="mr-2 h-4 w-4" /> Cancel Appointment
            </Button>
            <p className="text-xs text-muted-foreground mt-2">Cancelling will remove you from the queue permanently.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}

type Appointment = {
  id: string;
  userId: string;
  queueId: string;
  tokenNumber: number;
  status: 'waiting' | 'next' | 'serving' | 'completed' | 'skipped' | 'cancelled';
  joinTime: string;
};

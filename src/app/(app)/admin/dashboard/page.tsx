import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, PlusCircle, Users, Clock, CheckCircle } from "lucide-react"

import { queues, appointments } from "@/lib/data"
import AnalyticsSummary from "./_components/AnalyticsSummary"

export default function AdminDashboard() {
  const totalUsersWaiting = queues.reduce((acc, q) => acc + q.userCount, 0);
  const usersServedToday = appointments.filter(a => a.status === 'completed' && new Date(a.joinTime).toDateString() === new Date().toDateString()).length;
  const averageWaitTime = queues.length > 0 ? (queues.reduce((acc, q) => acc + q.averageServiceTime * q.userCount, 0) / totalUsersWaiting).toFixed(0) : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Queue
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Users Waiting
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsersWaiting}</div>
            <p className="text-xs text-muted-foreground">
              Across all active queues
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Users Served Today
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{usersServedToday}</div>
            <p className="text-xs text-muted-foreground">
              Since midnight
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Wait Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">~{averageWaitTime} min</div>
            <p className="text-xs text-muted-foreground">
              Estimated across all queues
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Managed Queues</CardTitle>
            <CardDescription>An overview of all active and inactive queues.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Queue Name</TableHead>
                  <TableHead className="hidden md:table-cell">Status</TableHead>
                  <TableHead className="hidden md:table-cell">Waiting</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {queues.map(queue => (
                  <TableRow key={queue.id}>
                    <TableCell className="font-medium">{queue.name}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant={queue.userCount > 0 ? "default" : "outline"} className={queue.userCount > 0 ? "bg-green-500" : ""}>
                        {queue.userCount > 0 ? "Active" : "Idle"}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{queue.userCount} users</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Live</DropdownMenuItem>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Daily Analytics</CardTitle>
            <CardDescription>AI-powered summary of today's activity.</CardDescription>
          </CardHeader>
          <CardContent>
            <AnalyticsSummary />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

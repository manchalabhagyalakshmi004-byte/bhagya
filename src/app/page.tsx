import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Clock, Users, BarChart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const featureCards = [
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: 'Save Time',
    description: 'No more waiting in long lines. Join a queue from anywhere and get notified when it\'s your turn.',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'Manage Easily',
    description: 'A simple dashboard for organizations to manage queues, view analytics, and improve service.',
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-primary" />,
    title: 'Stay Informed',
    description: 'Get real-time updates on your queue position and estimated waiting time. Never miss your turn.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-image");

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <svg
            className="h-8 w-8 text-primary"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2c-3.33 0-6 2.67-6 6s2.67 6 6 6 6-2.67 6-6-2.67-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
            <path d="M12 14c-4.42 0-8 1.79-8 4v2h16v-2c0-2.21-3.58-4-8-4z" />
          </svg>
          <h1 className="text-2xl font-bold text-gray-800">QueueEase</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">User Login</Link>
          </Button>
          <Button asChild>
            <Link href="/admin/login">Admin Login</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 font-headline">
                The smart way to wait.
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Join digital queues for banks, hospitals, and service centers.
                QueueEase saves you time and reduces stress, letting you know exactly when your turn is.
              </p>
              <div className="mt-8 flex gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <Link href="/signup">Get Started for Free</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-96 w-full">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg shadow-xl"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section id="features" className="py-20 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-base font-semibold text-primary">Features</p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl font-headline">
                Everything you need to stop waiting
              </h3>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
                QueueEase provides powerful features for both users and organizations.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featureCards.map((feature) => (
                <Card key={feature.title} className="bg-white hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary/10">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4 text-xl font-bold">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} QueueEase. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

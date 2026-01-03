"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { appointments, queues } from "@/lib/data";
import { summarizeAnalyticsData } from '@/ai/flows/summarize-analytics-data';
import { Bot, FileText, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AnalyticsSummary() {
    const [summary, setSummary] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerateSummary = async () => {
        setIsLoading(true);
        setSummary(null);

        const today = new Date().toDateString();
        const todaysAppointments = appointments.filter(a => a.status === 'completed' && new Date(a.joinTime).toDateString() === today);

        if (todaysAppointments.length === 0) {
            setSummary("No appointments were completed today, so no data is available to analyze.");
            setIsLoading(false);
            return;
        }

        const analyticsDataString = todaysAppointments.map(app => {
            const queue = queues.find(q => q.id === app.queueId);
            return `Appointment in ${queue?.name || 'Unknown Queue'} for token ${app.tokenNumber}.`;
        }).join('\n');

        try {
            const result = await summarizeAnalyticsData({ analyticsData: analyticsDataString });
            setSummary(result.summary);
        } catch (error) {
            console.error("Failed to generate summary:", error);
            setSummary("Sorry, I was unable to generate a summary at this time. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <Button onClick={handleGenerateSummary} disabled={isLoading} className="w-full">
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Bot className="mr-2 h-4 w-4" />
                )}
                {isLoading ? "Generating..." : "Generate AI Summary"}
            </Button>

            <div className="p-4 bg-gray-50 rounded-lg border min-h-[150px]">
                {isLoading && (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                )}
                
                {!isLoading && summary && (
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{summary}</p>
                )}
                
                {!isLoading && !summary && (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                        <FileText className="h-8 w-8 mb-2" />
                        <p className="text-sm">Click the button to generate a summary of today's queue activity.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

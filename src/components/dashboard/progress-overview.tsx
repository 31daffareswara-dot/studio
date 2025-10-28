'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import type { Progress } from '@/lib/types';

interface ProgressOverviewProps {
    progressData: Progress[];
}

const chartConfig = {
    score: {
        label: "Score",
        color: "hsl(var(--primary))",
    },
};

export function ProgressOverview({ progressData }: ProgressOverviewProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Progress Overview</CardTitle>
                <CardDescription>Your scores on different topics.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <ResponsiveContainer>
                        <BarChart data={progressData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="topic"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                tickFormatter={(value) => value.slice(0, 10) + (value.length > 10 ? '...' : '')}
                            />
                            <YAxis domain={[0, 100]} />
                            <Tooltip
                                cursor={false}
                                content={<ChartTooltipContent 
                                  indicator="dot"
                                  labelKey='topic'
                                  nameKey='score'
                                />}
                            />
                            <Bar dataKey="score" fill="var(--color-score)" radius={4} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}

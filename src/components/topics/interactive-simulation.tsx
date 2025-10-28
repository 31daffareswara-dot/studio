'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function InteractiveSimulation() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Interactive Simulation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-48 bg-secondary rounded-lg flex items-end justify-center overflow-hidden p-4">
           <div className="text-center text-muted-foreground text-sm">A bouncing ball demonstrates principles of kinematics.</div>
          <div 
            className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full absolute bottom-4 animate-bounce-ball shadow-lg"
          />
        </div>
      </CardContent>
    </Card>
  );
}

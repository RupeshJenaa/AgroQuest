import React from 'react';
import { Navbar } from '@/components/Navbar';
import { ClimateInsights } from '@/components/ClimateInsights';

const Climate = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar title="Climate Insights" showBackButton={true} backTo="/" />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Local Climate Insights</h1>
          <p className="text-muted-foreground text-lg">
            Real-time weather data and smart farming recommendations based on local climate conditions.
          </p>
        </div>

        <ClimateInsights />
      </main>
    </div>
  );
};

export default Climate;
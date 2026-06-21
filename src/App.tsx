// Main application component that orchestrates the entire app
import React, { useState } from 'react';
import { CargoProvider } from './context/CargoContext';
import { TruckProvider } from './context/TruckContext';
import { Header } from './components/Layout/Header';
import { CargoList } from './components/CargoList/CargoList';
import { LoadPlanViewer } from './components/LoadPlan/LoadPlanViewer';
import { ActionButtons } from './components/Controls/ActionButtons';

export const App: React.FC = () => {
  return (
    <CargoProvider>
      <TruckProvider>
        <div className="min-h-screen bg-gray-100">
          <Header />
          <main className="max-w-7xl mx-auto p-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-1">
                <CargoList />
              </div>
              <div className="lg:col-span-2">
                <ActionButtons />
                <LoadPlanViewer />
              </div>
            </div>
          </main>
        </div>
      </TruckProvider>
    </CargoProvider>
  );
};
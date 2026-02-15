import React, { useState } from 'react';
import { World } from './components/World';
import { StatusBar, AgentPanel, ControlsLegend } from './components/HUD';
import { MOCK_AGENTS } from './constants';

function App() {
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);

  const selectedAgent = selectedAgentId 
    ? MOCK_AGENTS.find(a => a.id === selectedAgentId) || null 
    : null;

  return (
    <div className="relative w-full h-full bg-[#FDF6EC]">
      {/* 3D Canvas */}
      <World
        onAgentSelect={setSelectedAgentId}
        selectedAgentId={selectedAgentId}
      />

      {/* UI Overlays */}
      <StatusBar />

      {/* Side Panel for Agent Details */}
      {selectedAgent && (
        <AgentPanel
          agent={selectedAgent}
          onClose={() => setSelectedAgentId(null)}
        />
      )}

      {/* Instructions */}
      <ControlsLegend />

      {/* Branding / Title */}
      <div className="absolute top-6 left-8 pointer-events-none">
        <h1 className="text-2xl font-bold text-stone-800 font-display tracking-tight">Razorville</h1>
        <p className="text-sm text-stone-500 font-medium">Where Agents Work For You</p>
      </div>
    </div>
  );
}

export default App;
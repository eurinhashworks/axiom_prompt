import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface ScoreGaugeProps {
  score: number;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  const data = [{ name: 'Score', value: score }];
  
  let color = '#ef4444'; // red
  if (score >= 50) color = '#eab308'; // yellow
  if (score >= 80) color = '#22c55e'; // green
  if (score >= 95) color = '#0ea5e9'; // axiom blue

  return (
    <div className="relative w-full h-40 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart 
          innerRadius="70%" 
          outerRadius="100%" 
          barSize={10} 
          data={data} 
          startAngle={180} 
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background={{ fill: '#1e293b' }}
            clockWise
            dataKey="value"
            cornerRadius={10}
            fill={color}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/3 text-center">
        <span className="text-4xl font-bold font-mono text-white block">{score}</span>
        <span className="text-xs text-slate-400 uppercase tracking-wider">Axiom Score</span>
      </div>
    </div>
  );
};
import React from 'react';
import { UserData } from '../components/Layout';

interface RoadMapProps {
  user: UserData | null;
}

const RoadMap: React.FC<RoadMapProps> = ({ user }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
      <span className="material-icons-round text-6xl text-slate-300 mb-4">map</span>
      <h2 className="text-2xl font-extrabold text-slate-700 mb-2">Road Map</h2>
      <p className="text-slate-400 text-sm">Lộ trình phát triển hệ thống.</p>
    </div>
  );
};

export default RoadMap;

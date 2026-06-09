import React from 'react';

const RackMap: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
      <span className="material-icons-round text-6xl text-slate-300 mb-4">grid_view</span>
      <h2 className="text-2xl font-extrabold text-slate-700 mb-2">Bản đồ Rack</h2>
      <p className="text-slate-400 text-sm">Sơ đồ kệ hàng kho.</p>
    </div>
  );
};

export default RackMap;

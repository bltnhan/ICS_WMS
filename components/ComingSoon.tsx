import React from 'react';

interface ComingSoonProps {
  title?: string;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ title = 'Tính năng này' }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
      <span className="material-icons-round text-6xl text-slate-300 mb-4">construction</span>
      <h2 className="text-2xl font-extrabold text-slate-700 mb-2">{title}</h2>
      <p className="text-slate-400 text-sm">Tính năng đang được phát triển. Vui lòng quay lại sau.</p>
    </div>
  );
};

export default ComingSoon;

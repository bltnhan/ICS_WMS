import React from 'react';

const BarcodeScanner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center p-8">
      <span className="material-icons-round text-6xl text-slate-300 mb-4">qr_code_scanner</span>
      <h2 className="text-2xl font-extrabold text-slate-700 mb-2">Quét mã vạch</h2>
      <p className="text-slate-400 text-sm">Tính năng quét barcode / QR code.</p>
    </div>
  );
};

export default BarcodeScanner;

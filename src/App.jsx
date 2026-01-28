import React, { useState, useMemo } from 'react';
import { 
  ShoppingCart, Cpu, HardDrive, Monitor, Zap, Box, 
  CheckCircle, AlertCircle, ExternalLink, RotateCcw, 
  ChevronRight, ChevronLeft, Save, Share2
} from 'lucide-react';

// --- DATABASE (Mock Data for Indian Market) ---
const PARTS_DATABASE = {
  cpu: [
    { id: 'c1', name: 'AMD Ryzen 5 7600', price: 18200, socket: 'AM5', wattage: 65, brand: 'AMD', cores: 6 },
    { id: 'c2', name: 'Intel Core i5-13400F', price: 19500, socket: 'LGA1700', wattage: 65, brand: 'Intel', cores: 10 },
    { id: 'c3', name: 'AMD Ryzen 7 7800X3D', price: 36500, socket: 'AM5', wattage: 120, brand: 'AMD', cores: 8 },
    { id: 'c4', name: 'Intel Core i7-14700K', price: 38900, socket: 'LGA1700', wattage: 125, brand: 'Intel', cores: 20 },
    { id: 'c5', name: 'AMD Ryzen 9 7950X', price: 54000, socket: 'AM5', wattage: 170, brand: 'AMD', cores: 16 },
  ],
  motherboard: [
    { id: 'm1', name: 'MSI PRO B650M-P', price: 11000, socket: 'AM5', format: 'mATX', wifi: false },
    { id: 'm2', name: 'Gigabyte B760M DS3H', price: 13500, socket: 'LGA1700', format: 'mATX', wifi: true },
    { id: 'm3', name: 'ASUS ROG Strix B650-A', price: 22000, socket: 'AM5', format: 'ATX', wifi: true },
    { id: 'm4', name: 'MSI MAG Z790 Tomahawk', price: 26500, socket: 'LGA1700', format: 'ATX', wifi: true },
    { id: 'm5', name: 'ASRock B650M PG Lightning', price: 12500, socket: 'AM5', format: 'mATX', wifi: true },
  ],
  ram: [
    { id: 'r1', name: 'Crucial 16GB (1x16) DDR5-4800', price: 4500, speed: 4800, modules: 1, color: 'black' },
    { id: 'r2', name: 'G.Skill Trident Z5 32GB (2x16) RGB', price: 10500, speed: 6000, modules: 2, color: 'silver' },
    { id: 'r3', name: 'Corsair Vengeance 32GB (2x16) 5200', price: 9200, speed: 5200, modules: 2, color: 'black' },
    { id: 'r4', name: 'Adata XPG Lancer 32GB RGB White', price: 11200, speed: 6000, modules: 2, color: 'white' },
  ],
  gpu: [
    { id: 'g1', name: 'Zotac RTX 3060 12GB', price: 25000, wattage: 170, vram: 12, length: 'short' },
    { id: 'g2', name: 'Gigabyte RTX 4060 Eagle', price: 29500, wattage: 115, vram: 8, length: 'medium' },
    { id: 'g3', name: 'Sapphire Pulse RX 7800 XT', price: 52000, wattage: 263, vram: 16, length: 'long' },
    { id: 'g4', name: 'Asus Dual RTX 4070 Super', price: 58000, wattage: 220, vram: 12, length: 'medium' },
    { id: 'g5', name: 'NVIDIA RTX 4090 Founders', price: 158000, wattage: 450, vram: 24, length: 'huge' },
  ],
  storage: [
    { id: 's1', name: 'WD Blue SN580 1TB NVMe', price: 5500, type: 'NVMe Gen4' },
    { id: 's2', name: 'Samsung 990 Pro 1TB NVMe', price: 10500, type: 'NVMe Gen4' },
    { id: 's3', name: 'Crucial P3 Plus 2TB', price: 11000, type: 'NVMe Gen4' },
    { id: 's4', name: 'Kingston NV2 1TB', price: 5100, type: 'NVMe Gen4' },
  ],
  psu: [
    { id: 'p1', name: 'Deepcool PK550D 550W', price: 3500, watts: 550, rating: 'Bronze' },
    { id: 'p2', name: 'Corsair RM750e 750W', price: 8500, watts: 750, rating: 'Gold' },
    { id: 'p3', name: 'MSI MPG A850G 850W', price: 11000, watts: 850, rating: 'Gold' },
    { id: 'p4', name: 'Asus ROG Thor 1000W', price: 28000, watts: 1000, rating: 'Platinum' },
  ],
  case: [
    { id: 'ca1', name: 'Ant Esports ICE-100', price: 3500, form: 'Mid Tower', style: 'mesh' },
    { id: 'ca2', name: 'Lian Li Lancool 216', price: 8500, form: 'Mid Tower', style: 'glass' },
    { id: 'ca3', name: 'NZXT H6 Flow', price: 11500, form: 'Mid Tower', style: 'fishtank' },
    { id: 'ca4', name: 'Corsair 4000D Airflow', price: 6500, form: 'Mid Tower', style: 'mesh' },
  ]
};

const STEPS = [
  { key: 'cpu', label: 'Processor', icon: Cpu, desc: 'The brain of your computer.' },
  { key: 'motherboard', label: 'Motherboard', icon: Box, desc: 'Connects all components together.' },
  { key: 'ram', label: 'Memory', icon: HardDrive, desc: 'Short term memory for multitasking.' },
  { key: 'gpu', label: 'Graphics', icon: Monitor, desc: 'Renders images and games.' },
  { key: 'storage', label: 'Storage', icon: HardDrive, desc: 'Where files and OS live.' },
  { key: 'psu', label: 'Power', icon: Zap, desc: 'Supplies electricity to the PC.' },
  { key: 'case', label: 'Cabinet', icon: Box, desc: 'Holds everything together.' },
];

export default function PCBuilderApp() {
  const [currentStep, setCurrentStep] = useState(0);
  const [build, setBuild] = useState({
    cpu: null,
    motherboard: null,
    ram: null,
    gpu: null,
    storage: null,
    psu: null,
    case: null,
  });
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  // --- LOGIC: COMPATIBILITY FILTERING ---
  const currentPartsList = useMemo(() => {
    const stepKey = STEPS[currentStep].key;
    let parts = PARTS_DATABASE[stepKey];

    // Filter Motherboards based on CPU Socket
    if (stepKey === 'motherboard' && build.cpu) {
      parts = parts.filter(m => m.socket === build.cpu.socket);
    }

    // Filter PSU based on estimated wattage (optional strictness, here we just show all but visually warn if too low?)
    // For now, we show all PSUs but we could sort them.
    
    return parts;
  }, [currentStep, build]);

  // --- LOGIC: CALCULATIONS ---
  const totalPrice = Object.values(build).reduce((acc, part) => acc + (part ? part.price : 0), 0);
  const estimatedWattage = (build.cpu?.wattage || 0) + (build.gpu?.wattage || 0) + 100; // +100W overhead
  
  // Is the current PSU sufficient?
  const psuIssue = build.psu && build.psu.watts < estimatedWattage;

  const handleSelect = (part) => {
    setBuild(prev => {
      // If changing CPU, clear motherboard if incompatible
      const newBuild = { ...prev, [STEPS[currentStep].key]: part };
      if (STEPS[currentStep].key === 'cpu' && prev.motherboard) {
        if (prev.motherboard.socket !== part.socket) {
          newBuild.motherboard = null; 
        }
      }
      return newBuild;
    });
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(prev => prev + 1);
    else setShowSummaryModal(true);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const resetBuild = () => {
    setBuild({ cpu: null, motherboard: null, ram: null, gpu: null, storage: null, psu: null, case: null });
    setCurrentStep(0);
    setShowSummaryModal(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      
      {/* NAVBAR */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Monitor className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Quantum <span className="text-indigo-600">Builds</span></span>
          </div>

          <div className="flex items-center gap-4">
             <div className={`hidden md:flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${psuIssue ? 'bg-red-50 border-red-200 text-red-700' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
                <Zap className={`w-4 h-4 ${psuIssue ? 'text-red-500' : 'text-amber-500'}`} />
                {estimatedWattage}W {build.psu ? `/ ${build.psu.watts}W` : 'Est.'}
             </div>
             <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-sm">
                <span className="text-xs text-slate-400 uppercase font-semibold">Total</span>
                <span className="font-bold">₹{totalPrice.toLocaleString('en-IN')}</span>
             </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto w-full p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: WIZARD & SELECTION */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
          
          {/* Steps Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 overflow-x-auto">
             <div className="flex justify-between min-w-[600px] relative">
               {/* Connecting Line */}
               <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
               
               {STEPS.map((step, idx) => {
                 const isCompleted = build[step.key] !== null;
                 const isCurrent = idx === currentStep;
                 const Icon = step.icon;

                 return (
                   <button 
                    key={step.key}
                    onClick={() => setCurrentStep(idx)}
                    className={`group relative flex flex-col items-center gap-2 p-2 rounded-lg transition-all
                      ${isCurrent ? 'scale-105' : 'hover:bg-slate-50'}
                    `}
                   >
                     <div className={`
                       w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-sm transition-colors
                       ${isCompleted ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 
                         isCurrent ? 'bg-indigo-600 border-indigo-600 text-white' : 
                         'bg-white border-slate-300 text-slate-400'}
                     `}>
                       {isCompleted && !isCurrent ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                     </div>
                     <span className={`text-xs font-semibold whitespace-nowrap ${isCurrent ? 'text-indigo-700' : 'text-slate-500'}`}>
                       {step.label}
                     </span>
                   </button>
                 );
               })}
             </div>
          </div>

          {/* Selection Grid */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-grow flex flex-col">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-2xl font-bold text-slate-800">Select {STEPS[currentStep].label}</h2>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Step {currentStep + 1} of {STEPS.length}</span>
              </div>
              <p className="text-slate-500 text-sm">{STEPS[currentStep].desc}</p>
              
              {/* Contextual Warnings */}
              {STEPS[currentStep].key === 'motherboard' && build.cpu && (
                <div className="mt-4 flex items-center gap-2 text-sm text-indigo-700 bg-indigo-50 px-3 py-2 rounded-md border border-indigo-100">
                  <AlertCircle className="w-4 h-4" />
                  Showing only motherboards compatible with <strong>{build.cpu.brand} {build.cpu.socket}</strong>.
                </div>
              )}
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto custom-scrollbar">
              {currentPartsList.map(part => {
                const isSelected = build[STEPS[currentStep].key]?.id === part.id;
                return (
                  <div 
                    key={part.id}
                    onClick={() => handleSelect(part)}
                    className={`
                      relative flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 group
                      ${isSelected 
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-1 ring-indigo-600' 
                        : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md'}
                    `}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`font-bold text-base ${isSelected ? 'text-indigo-900' : 'text-slate-800'}`}>{part.name}</h3>
                      {isSelected && <div className="bg-indigo-600 text-white rounded-full p-1"><CheckCircle className="w-3 h-3" /></div>}
                    </div>
                    
                    <div className="flex-grow space-y-1 mb-4">
                      {Object.entries(part).map(([k, v]) => {
                        if (['id', 'name', 'price', 'image'].includes(k)) return null;
                        return (
                          <div key={k} className="flex items-center justify-between text-xs text-slate-500">
                            <span className="capitalize text-slate-400">{k}</span>
                            <span className="font-medium text-slate-700">{v.toString()}</span>
                          </div>
                        )
                      })}
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="font-bold text-lg text-slate-900">₹{part.price.toLocaleString('en-IN')}</span>
                      <a 
                        href={`https://www.amazon.in/s?k=${encodeURIComponent(part.name)}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()} 
                        className="text-xs flex items-center gap-1 text-slate-400 hover:text-orange-600 transition-colors"
                      >
                        Amazon <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )
              })}
            </div>
            
            <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-between items-center">
              <button 
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft className="w-4 h-4 mr-1" /> Back
              </button>
              
              <div className="flex gap-3">
                 <button 
                  onClick={resetBuild}
                  className="flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all"
                >
                  <RotateCcw className="w-4 h-4 mr-1" /> Reset
                </button>
                <button 
                  onClick={handleNext}
                  disabled={!build[STEPS[currentStep].key]}
                  className="flex items-center px-6 py-2 text-sm font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all"
                >
                  {currentStep === STEPS.length - 1 ? 'Finish Build' : 'Next Step'} <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PREVIEW & SUMMARY */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-6">
          
          {/* VISUALIZER */}
          <div className="sticky top-24">
            <div className="bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-800 text-white relative overflow-hidden group">
               {/* Background Glow */}
               <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 pointer-events-none" />
               
               <div className="flex justify-between items-center mb-6 relative z-10">
                 <h3 className="font-bold text-slate-100 flex items-center gap-2">
                   <Box className="w-4 h-4 text-indigo-400" /> Quantum Build Preview
                 </h3>
                 <div className="flex gap-2">
                    <div className={`w-2 h-2 rounded-full ${build.cpu ? 'bg-green-400 animate-pulse' : 'bg-slate-700'}`} title="CPU Ready" />
                    <div className={`w-2 h-2 rounded-full ${build.gpu ? 'bg-green-400 animate-pulse' : 'bg-slate-700'}`} title="GPU Ready" />
                    <div className={`w-2 h-2 rounded-full ${build.psu ? 'bg-green-400 animate-pulse' : 'bg-slate-700'}`} title="Power Ready" />
                 </div>
               </div>

               {/* CHASSIS VISUAL */}
               <div className="relative w-full aspect-[3/4] border-4 border-slate-700 rounded-xl bg-slate-800/80 backdrop-blur-sm p-4 transition-all duration-500">
                  
                  {/* Case Fan Animation (Only if case selected) */}
                  {build.case && (
                    <div className="absolute top-4 right-4 w-12 h-12 rounded-full border-2 border-slate-600 flex items-center justify-center opacity-50 animate-spin-slow">
                       <div className="w-full h-1 bg-slate-600 absolute rotate-0" />
                       <div className="w-full h-1 bg-slate-600 absolute rotate-90" />
                    </div>
                  )}

                  {/* Motherboard Base */}
                  <div className={`
                    absolute top-6 left-6 right-16 bottom-20 border-2 rounded-lg transition-all duration-700 flex flex-col p-2
                    ${build.motherboard 
                      ? 'border-indigo-500/50 bg-indigo-900/20 shadow-[0_0_20px_rgba(99,102,241,0.2)]' 
                      : 'border-slate-700 border-dashed bg-transparent'}
                  `}>
                     {/* CPU Socket */}
                     <div className={`
                       w-16 h-16 mx-auto mt-4 border rounded flex items-center justify-center transition-all duration-500 relative
                       ${build.cpu 
                         ? 'border-indigo-400 bg-indigo-800 shadow-[0_0_15px_rgba(129,140,248,0.5)]' 
                         : 'border-slate-600 bg-slate-700/50'}
                     `}>
                        {build.cpu && <Cpu className="w-8 h-8 text-indigo-200" />}
                        {build.cpu && <span className="absolute -bottom-4 text-[9px] text-indigo-300 font-mono whitespace-nowrap">{build.cpu.brand}</span>}
                     </div>

                     {/* RAM Slots (Right of CPU) */}
                     <div className="absolute top-6 right-4 flex gap-1 h-20">
                        {[1, 2, 3, 4].map(slot => (
                          <div key={slot} className={`
                             w-1.5 h-full rounded-sm transition-all duration-300
                             ${build.ram && slot <= (build.ram.modules * 2) // Visualizing slots
                               ? 'bg-gradient-to-b from-green-400 to-green-600 shadow-[0_0_8px_rgba(74,222,128,0.6)]' 
                               : 'bg-slate-700 border border-slate-600'}
                          `} />
                        ))}
                     </div>

                     {/* GPU Slot (PCIe) */}
                     <div className="mt-auto mb-8 px-2 relative">
                        <div className="h-1 bg-slate-600 w-full mb-1 rounded-full opacity-50" />
                        
                        {/* THE GPU CARD */}
                        <div className={`
                          absolute bottom-0 left-0 h-10 border-l-4 rounded-r-md flex items-center justify-center text-[10px] font-bold tracking-wider transition-all duration-700 origin-left
                          ${build.gpu 
                            ? 'w-[95%] bg-gradient-to-r from-purple-900 to-purple-800 border-purple-500 text-purple-100 shadow-lg' 
                            : 'w-0 opacity-0'}
                        `}>
                           {build.gpu && <span className="truncate px-2">GEFORCE RTX</span>}
                        </div>
                     </div>
                  </div>

                  {/* PSU Compartment */}
                  <div className={`
                    absolute bottom-0 left-0 right-0 h-16 border-t border-slate-700 bg-slate-800 flex items-center justify-center transition-all duration-500
                    ${build.psu ? 'bg-slate-800' : 'opacity-50'}
                  `}>
                     {build.psu && (
                       <div className="flex items-center gap-2 text-yellow-500">
                          <Zap className="w-5 h-5 fill-yellow-500" />
                          <span className="text-xs font-mono font-bold text-yellow-600">{build.psu.watts}W</span>
                       </div>
                     )}
                     <div className="absolute right-4 top-4 w-24 h-8 bg-slate-900 rounded border border-slate-700 flex items-center justify-center">
                        {build.storage ? <span className="text-[9px] text-blue-400">NVMe Active</span> : <span className="text-[9px] text-slate-600">No Drive</span>}
                     </div>
                  </div>
               </div>

               {/* Mini BOM List */}
               <div className="mt-4 space-y-2">
                 <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Components</h4>
                 <div className="space-y-1">
                   {STEPS.map(step => {
                     const part = build[step.key];
                     if(!part) return null;
                     return (
                       <div key={step.key} className="flex justify-between text-xs text-slate-300 border-b border-slate-800 pb-1 last:border-0">
                         <span>{step.label}</span>
                         <span className="truncate max-w-[120px] text-right text-indigo-300">{part.name}</span>
                       </div>
                     )
                   })}
                 </div>
               </div>
            </div>
          </div>
        </div>
      </main>

      {/* SUMMARY MODAL */}
      {showSummaryModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 bg-indigo-600 text-white flex justify-between items-center">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-300" /> Build Complete!
              </h2>
              <button onClick={() => setShowSummaryModal(false)} className="text-white/80 hover:text-white">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              {psuIssue && (
                 <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-red-800">Power Supply Warning</h4>
                      <p className="text-sm text-red-600">Your estimated usage is {estimatedWattage}W, but your selected PSU is only {build.psu?.watts}W. We recommend upgrading the PSU.</p>
                    </div>
                 </div>
              )}

              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="pb-2 font-medium">Component</th>
                    <th className="pb-2 font-medium">Model</th>
                    <th className="pb-2 font-medium text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {STEPS.map(step => {
                     const part = build[step.key];
                     return (
                       <tr key={step.key}>
                         <td className="py-3 text-slate-500">{step.label}</td>
                         <td className="py-3 font-medium text-slate-900">
                           {part ? (
                             <a href={`https://www.amazon.in/s?k=${encodeURIComponent(part.name)}`} target="_blank" rel="noreferrer" className="hover:text-indigo-600 hover:underline flex items-center gap-1">
                               {part.name} <ExternalLink className="w-3 h-3 text-slate-400" />
                             </a>
                           ) : <span className="text-slate-300 italic">Not Selected</span>}
                         </td>
                         <td className="py-3 text-right font-mono">
                           {part ? `₹${part.price.toLocaleString('en-IN')}` : '—'}
                         </td>
                       </tr>
                     )
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-slate-800">
                    <td className="pt-4 font-bold text-lg">Total Estimate</td>
                    <td className="pt-4"></td>
                    <td className="pt-4 text-right font-bold text-xl text-indigo-700">₹{totalPrice.toLocaleString('en-IN')}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
              <button 
                onClick={() => setShowSummaryModal(false)}
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-white transition-colors"
              >
                Keep Editing
              </button>
              <button 
                className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-lg flex items-center gap-2 transition-all"
                onClick={() => alert("This would save the build to your profile!")}
              >
                <Save className="w-4 h-4" /> Save Build
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
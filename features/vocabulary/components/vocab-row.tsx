{/* FLOATING CONTEXTUAL TRANSLATION BUBBLE */}
<div 
  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 
             w-64 p-3 rounded-lg shadow-xl text-sm
             bg-slate-900 text-slate-100 border border-slate-800"
  style={{ pointerEvents: 'none' }}
>
  <div className="font-semibold text-indigo-400 mb-1">Meaning // Bedeutung:</div>
  {/* Changed item to word here */}
  <p className="text-slate-200">{word['English Meaning'] || '-'}</p>
  
  {/* Indicator arrow centered at the bottom */}
  <div className="absolute top-full left-1/2 -translate-x-1/2 
                  border-4 border-transparent border-t-slate-900" 
  />
</div>
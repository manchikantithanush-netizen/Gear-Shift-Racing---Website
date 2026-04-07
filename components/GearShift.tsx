import React, { useState, useRef, useEffect } from 'react';

const GearShift: React.FC<{ onToggle: (isLight: boolean) => void }> = ({ onToggle }) => {
  const [isUp, setIsUp] = useState(false); // false = Bottom (Race/Dark), true = Top (Eco/Light)
  const [isDragging, setIsDragging] = useState(false);
  const [offsetY, setOffsetY] = useState(0);
  
  const trackRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const startY = useRef(0);
  const currentY = useRef(0);
  
  // Track Dimensions
  const TRACK_HEIGHT = 160;
  const KNOB_HEIGHT = 48; // h-12 = 48px
  const PADDING = 6;
  // Maximum travel distance (Top Y to Bottom Y)
  const MAX_TRAVEL = TRACK_HEIGHT - KNOB_HEIGHT - (PADDING * 2);

  // Initialize position based on mode
  useEffect(() => {
    // If isUp (Eco), position is 0 (top). If !isUp (Race), position is MAX_TRAVEL (bottom).
    currentY.current = isUp ? 0 : MAX_TRAVEL;
    setOffsetY(currentY.current);
  }, [isUp]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    startY.current = e.clientY;
    
    // Capture pointer to handle drag outside element
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const deltaY = e.clientY - startY.current;
    
    // Calculate new potential position
    // If we started at Top (0), new pos is 0 + delta
    // If we started at Bottom (MAX_TRAVEL), new pos is MAX_TRAVEL + delta
    const startPos = isUp ? 0 : MAX_TRAVEL;
    let newPos = startPos + deltaY;

    // Clamp values strictly between 0 and MAX_TRAVEL
    newPos = Math.max(0, Math.min(newPos, MAX_TRAVEL));
    
    setOffsetY(newPos);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    setIsDragging(false);
    (e.target as Element).releasePointerCapture(e.pointerId);

    // Snap Logic
    // If passed midpoint, toggle. Else return to start.
    const midpoint = MAX_TRAVEL / 2;
    let targetState = isUp; // Default to current

    if (offsetY > midpoint) {
      targetState = false; // Snap to Bottom (Race)
    } else {
      targetState = true; // Snap to Top (Eco)
    }

    // Only update state if changed
    if (targetState !== isUp) {
        setIsUp(targetState);
        onToggle(targetState);
    }
    
    // Reset visual offset to exact anchor points
    setOffsetY(targetState ? 0 : MAX_TRAVEL);
  };

  return (
    <div className="fixed bottom-10 left-10 z-50 flex flex-col items-center gap-4 select-none touch-none">
       {/* Shifter Base */}
       <div 
         ref={trackRef}
         className="relative w-16 bg-[#1a1a1a] rounded-[2rem] border-2 border-[#333] shadow-[0_10px_40px_rgba(0,0,0,0.6)] overflow-hidden box-border"
         style={{ height: `${TRACK_HEIGHT}px` }}
       >
          {/* Inner Groove */}
          <div className="absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-2 bg-black/60 rounded-full shadow-[inset_0_2px_6px_rgba(0,0,0,1)] border-x border-white/5"></div>
          
          {/* Mode Icons/LEDs */}
          <div className={`absolute top-6 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full transition-all duration-300 z-0 ${isUp ? 'bg-green-400 shadow-[0_0_10px_#4ade80]' : 'bg-white/10'}`}></div>
          <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full transition-all duration-300 z-0 ${!isUp ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-white/10'}`}></div>

          {/* The Knob */}
          <div 
             ref={knobRef}
             onPointerDown={handlePointerDown}
             onPointerMove={handlePointerMove}
             onPointerUp={handlePointerUp}
             className={`
               absolute left-2 w-11 h-12
               rounded-lg
               flex items-center justify-center
               shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.4)]
               z-20 cursor-grab active:cursor-grabbing
             `}
             style={{
               top: `${PADDING}px`,
               transform: `translateY(${offsetY}px)`,
               transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
               background: isUp ? 'linear-gradient(to bottom, #f0f0f0, #d4d4d4)' : 'linear-gradient(to bottom, #D4002A, #99001E)',
               borderTop: '1px solid rgba(255,255,255,0.5)',
               borderBottom: '1px solid rgba(0,0,0,0.3)'
             }}
          >
             {/* Grip Lines */}
             <div className="flex gap-[3px] opacity-30 pointer-events-none">
               <div className="w-[2px] h-5 bg-black rounded-full"></div>
               <div className="w-[2px] h-5 bg-black rounded-full"></div>
               <div className="w-[2px] h-5 bg-black rounded-full"></div>
             </div>
          </div>
       </div>

       {/* Label */}
       <div className={`
         px-3 py-1.5 rounded bg-black/80 backdrop-blur-md border border-white/10
         text-[9px] font-display font-bold tracking-[0.2em] uppercase 
         transition-all duration-300 min-w-[100px] text-center
         ${isUp ? 'text-green-400 border-green-500/30' : 'text-gsr-red border-gsr-red/30'}
       `}>
         {isUp ? 'ECO MODE' : 'RACE MODE'}
       </div>
    </div>
  );
};

export default GearShift;
import React from 'react';
import Wheel from './Wheel';

interface TrainProps {
  style?: React.CSSProperties;
  className?: string;
  showEngine?: boolean;
  showCarriage?: boolean;
  enginePosition?: { x: number; y: number };
  carriagePosition?: { x: number; y: number };
  wheelSize?: number;
  wheelDuration?: number;
  connectorVisible?: boolean;
  position?: React.CSSProperties;
}

export default function Train({
  style = {},
  className = '',
  showEngine = true,
  showCarriage = true,
  enginePosition = { x: 0, y: 0 },
  carriagePosition = { x: 120, y: 0 },
  wheelSize = 32,
  wheelDuration = 1.5,
  connectorVisible = true,
  position = {},
}: TrainProps) {
  return (
    <div
      className={className}
      style={{
        position: position && Object.keys(position).length > 0 ? 'absolute' : 'relative',
        ...position,
        ...style,
        filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))',
      }}
    >
      {/* Engine */}
      {showEngine && (
        <div style={{ 
          position: 'absolute', 
          left: enginePosition.x, 
          bottom: enginePosition.y, 
          width: 200, 
          height: 100, 
          zIndex: 4,
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
        }}>
          {/* Engine shadow */}
          <div
            style={{
              position: 'absolute',
              left: 4,
              bottom: -8,
              width: 192,
              height: 20,
              background: 'radial-gradient(ellipse, rgba(0,0,0,0.2) 0%, transparent 70%)',
              borderRadius: '50%',
              zIndex: 0,
            }}
          />
          
          <img
            src="/engine.png"
            alt="Engine"
            style={{ 
              width: 200, 
              height: 'auto', 
              display: 'block', 
              position: 'relative', 
              zIndex: 4,
              filter: 'brightness(1.1) contrast(1.1)',
            }}
          />
          
          {/* Engine metallic highlights */}
          <div
            style={{
              position: 'absolute',
              top: 5,
              left: 10,
              width: 180,
              height: 30,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)',
              borderRadius: '8px 8px 0 0',
              zIndex: 5,
              pointerEvents: 'none',
            }}
          />
          
          {/* Engine Wheel */}
          <Wheel
            size={wheelSize}
            rotate={true}
            duration={wheelDuration}
            style={{
              position: 'absolute',
              left: 80,
              bottom: -20,
              zIndex: 5,
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
            }}
          />
          
          {/* Engine details - smokestack */}
          <div
            style={{
              position: 'absolute',
              top: 15,
              right: 25,
              width: 12,
              height: 25,
              background: 'linear-gradient(180deg, #444 0%, #666 50%, #444 100%)',
              borderRadius: '6px 6px 0 0',
              zIndex: 6,
              boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2)',
            }}
          />
          
          {/* Engine details - headlight */}
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 15,
              width: 16,
              height: 16,
              background: 'radial-gradient(circle, #fff 0%, #ffd700 30%, #ff8c00 70%, #ff4500 100%)',
              borderRadius: '50%',
              zIndex: 6,
              boxShadow: '0 0 8px rgba(255,215,0,0.6), inset 0 1px 2px rgba(255,255,255,0.8)',
            }}
          />
        </div>
      )}

      {/* Connector between engine and carriage */}
      {connectorVisible && showEngine && showCarriage && (
        <div
          style={{
            position: 'absolute',
            left: enginePosition.x + 120,
            bottom: enginePosition.y + 20,
            width: 30,
            height: 8,
            background: 'linear-gradient(180deg, #666 0%, #444 50%, #222 100%)',
            borderRadius: 4,
            zIndex: 1,
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1), 0 1px 2px rgba(0,0,0,0.3)',
          }}
        />
      )}

      {/* Carriage */}
      {showCarriage && (
        <div style={{ 
          position: 'absolute', 
          left: carriagePosition.x, 
          bottom: carriagePosition.y, 
          width: 140, 
          height: 80, 
          zIndex: 2,
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))',
        }}>
          {/* Carriage shadow */}
          <div
            style={{
              position: 'absolute',
              left: 2,
              bottom: -6,
              width: 136,
              height: 16,
              background: 'radial-gradient(ellipse, rgba(0,0,0,0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              zIndex: 0,
            }}
          />
          
          <img
            src="/carriage.png"
            alt="Carriage"
            style={{ 
              width: 140, 
              height: 'auto', 
              display: 'block', 
              position: 'relative', 
              zIndex: 2,
              filter: 'brightness(1.05) contrast(1.05)',
            }}
          />
          
          {/* Carriage metallic highlights */}
          <div
            style={{
              position: 'absolute',
              top: 3,
              left: 8,
              width: 124,
              height: 25,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%)',
              borderRadius: '6px 6px 0 0',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          />
          
          {/* Carriage windows */}
          <div
            style={{
              position: 'absolute',
              top: 15,
              left: 15,
              width: 20,
              height: 15,
              background: 'linear-gradient(135deg, #87CEEB 0%, #4682B4 100%)',
              borderRadius: '3px',
              zIndex: 3,
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3), 0 0 4px rgba(135,206,235,0.4)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 15,
              right: 15,
              width: 20,
              height: 15,
              background: 'linear-gradient(135deg, #87CEEB 0%, #4682B4 100%)',
              borderRadius: '3px',
              zIndex: 3,
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3), 0 0 4px rgba(135,206,235,0.4)',
            }}
          />
          
          {/* Wheels for Carriage */}
          <Wheel
            size={wheelSize}
            rotate={true}
            duration={wheelDuration}
            style={{
              position: 'absolute',
              left: 25,
              bottom: -16,
              zIndex: 3,
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
            }}
          />
          <Wheel
            size={wheelSize}
            rotate={true}
            duration={wheelDuration}
            style={{
              position: 'absolute',
              left: 85,
              bottom: -16,
              zIndex: 3,
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
            }}
          />
        </div>
      )}
    </div>
  );
} 
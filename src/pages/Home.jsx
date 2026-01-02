import React, { useRef, useState, useEffect } from 'react';
import './Home.css'

export default function PaintApp() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#00ff00');
  const [brushWidth, setBrushWidth] = useState(5);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = color;
    ctx.lineWidth = brushWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = opacity;
    
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#fff',
      padding: '0px 16px'
    }}>
      <h1 style={{
        fontSize: '3rem',
        fontWeight: '600',
        textAlign: 'center',
        marginBottom: '3px',
        color: '#360fe2ff',
        fontFamily: 'cursive',
        fontStyle: 'italic'
      }}>
        Paint App
      </h1>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        backgroundColor: '#ffffff',
        border: '2px solid #000000ff',
        padding: '32px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '48px',
          marginBottom: '24px',
          backgroundColor: '#e5e7eb',
          padding: '12px 24px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <label style={{
              fontWeight: '600',
              color: '#1f2937'
            }}>Brush Color</label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{
                width: '56px',
                height: '28px',
                cursor: 'pointer',
                border: '1px solid #e8ecf3ff'
              }}
            />
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <label style={{
              fontWeight: '600',
              color: '#1f2937'
            }}>Brush Width</label>
            <input
              type="range"
              min="1"
              max="100"
              value={brushWidth}
              onChange={(e) => setBrushWidth(e.target.value)}
              className="custom-range"
              style={{
                color: '#360fe2',
                width: '160px'
              }}
            />
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <label style={{
              fontWeight: '600',
              color: '#1f2937'
            }}>Brush Opacity</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={opacity}
              onChange={(e) => setOpacity(e.target.value)}
              style={{
                width: '160px'
              }}
            />
          </div>
        </div>
        
        <canvas
          ref={canvasRef}
          width={1220}
          height={450}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          style={{
            cursor: 'crosshair',
            width: '100%',
            display: 'block',
            backgroundColor:'white'
          }}
        />
      </div>
    </div>
  );
}
'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { NETWORK_NODES, NETWORK_EDGES } from '@/lib/demoData';
import type { NetworkNode } from '@/lib/demoData';

const NODE_COLORS: Record<string, string> = {
  PERSON: '#f59e0b',
  PHONE: '#06b6d4',
  BANK_ACCOUNT: '#22c55e',
  DEVICE: '#8b5cf6',
  LOCATION: '#ef4444',
};

const COMMUNITY_COLORS: Record<string, string> = {
  'comm-A': '#f59e0b',
  'comm-B': '#06b6d4',
  'comm-C': '#ef4444',
  'comm-D': '#22c55e',
};

const RELATIONSHIP_COLORS: Record<string, string> = {
  BUSINESS_PARTNER: '#f59e0b',
  CALLED: '#06b6d4',
  USES_PHONE: '#94a3b8',
  CONTROLS_ACCOUNT: '#22c55e',
  TRANSFERRED_TO: '#ef4444',
  ASSOCIATE: '#a855f7',
  USES_DEVICE: '#64748b',
  KNOWN_ASSOCIATE: '#f97316',
};

interface NetworkGraphProps {
  selectedNodeId: string | null;
  onNodeSelect: (node: NetworkNode | null) => void;
  colorMode: 'type' | 'community' | 'risk';
  showLabels: boolean;
  filterCaseId: string | null;
}

interface SimNode extends NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  fx?: number;
  fy?: number;
}

export default function NetworkGraph({
  selectedNodeId,
  onNodeSelect,
  colorMode,
  showLabels,
  filterCaseId,
}: NetworkGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const nodesRef = useRef<SimNode[]>([]);
  const isDraggingRef = useRef(false);
  const dragNodeRef = useRef<SimNode | null>(null);
  const [dimensions, setDimensions] = useState({ w: 800, h: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredNodes = filterCaseId
    ? NETWORK_NODES.filter(n => n.caseIds.includes(filterCaseId))
    : NETWORK_NODES;

  const filteredNodeIds = new Set(filteredNodes.map(n => n.id));

  const filteredEdges = NETWORK_EDGES.filter(
    e => filteredNodeIds.has(e.source) && filteredNodeIds.has(e.target)
  );

  const getNodeColor = useCallback((node: NetworkNode) => {
    if (colorMode === 'community') return COMMUNITY_COLORS[node.communityId] || '#64748b';
    if (colorMode === 'risk') {
      const riskColors = { CRITICAL: '#ef4444', HIGH: '#f97316', MEDIUM: '#f59e0b', LOW: '#22c55e' };
      return riskColors[node.riskLevel] || '#64748b';
    }
    return NODE_COLORS[node.type] || '#64748b';
  }, [colorMode]);

  const getNodeRadius = (node: NetworkNode) => {
    const base = 8;
    const extra = Math.floor(node.degreeCentrality * 14);
    return base + extra;
  };

  // Initialize simulation nodes
  useEffect(() => {
    const cx = dimensions.w / 2;
    const cy = dimensions.h / 2;
    nodesRef.current = filteredNodes.map((n, i) => ({
      ...n,
      x: cx + Math.cos((i / filteredNodes.length) * Math.PI * 2) * 180,
      y: cy + Math.sin((i / filteredNodes.length) * Math.PI * 2) * 180,
      vx: 0,
      vy: 0,
    }));
  }, [filteredNodes.length, dimensions]);

  // Resize observer
  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new ResizeObserver(entries => {
      const entry = entries[0];
      if (entry) {
        setDimensions({ w: entry.contentRect.width, h: entry.contentRect.height });
      }
    });
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  // Force simulation + render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tick = () => {
      const nodes = nodesRef.current;

      // Apply forces
      nodes.forEach(n => {
        if (n.fx !== undefined) return;
        // Center gravity
        n.vx += (dimensions.w / 2 - n.x) * 0.002;
        n.vy += (dimensions.h / 2 - n.y) * 0.002;

        // Repulsion
        nodes.forEach(m => {
          if (m.id === n.id) return;
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = 1800 / (dist * dist);
          n.vx += (dx / dist) * force * 0.05;
          n.vy += (dy / dist) * force * 0.05;
        });
      });

      // Edge attraction
      filteredEdges.forEach(edge => {
        const s = nodes.find(n => n.id === edge.source);
        const t = nodes.find(n => n.id === edge.target);
        if (!s || !t) return;
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const target = 120 + edge.weight * 8;
        const force = (dist - target) * 0.03;
        s.vx += (dx / dist) * force;
        s.vy += (dy / dist) * force;
        t.vx -= (dx / dist) * force;
        t.vy -= (dy / dist) * force;
      });

      // Update positions
      nodes.forEach(n => {
        if (n.fx !== undefined) { n.x = n.fx; n.y = n.fy!; return; }
        n.vx *= 0.85;
        n.vy *= 0.85;
        n.x += n.vx;
        n.y += n.vy;
        n.x = Math.max(30, Math.min(dimensions.w - 30, n.x));
        n.y = Math.max(30, Math.min(dimensions.h - 30, n.y));
      });

      // Clear
      ctx.clearRect(0, 0, dimensions.w, dimensions.h);

      // Draw grid
      ctx.strokeStyle = 'rgba(30,41,59,0.4)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < dimensions.w; x += 60) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, dimensions.h); ctx.stroke();
      }
      for (let y = 0; y < dimensions.h; y += 60) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(dimensions.w, y); ctx.stroke();
      }

      // Draw edges
      filteredEdges.forEach(edge => {
        const s = nodes.find(n => n.id === edge.source);
        const t = nodes.find(n => n.id === edge.target);
        if (!s || !t) return;
        const color = RELATIONSHIP_COLORS[edge.relationshipType] || '#334155';
        ctx.strokeStyle = edge.isCorrelated
          ? `rgba(245,158,11,${0.3 + edge.weight * 0.04})`
          : `rgba(${hexToRgb(color)},${0.2 + edge.weight * 0.04})`;
        ctx.lineWidth = edge.isCorrelated ? 2 : 1 + edge.weight * 0.15;
        if (edge.isCorrelated) {
          ctx.setLineDash([4, 3]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(t.x, t.y);
        ctx.stroke();
        ctx.setLineDash([]);

        // Edge label (midpoint)
        if (showLabels) {
          const mx = (s.x + t.x) / 2;
          const my = (s.y + t.y) / 2;
          ctx.font = '8px var(--font-mono)';
          ctx.fillStyle = 'rgba(100,116,139,0.8)';
          ctx.textAlign = 'center';
          ctx.fillText(edge.relationshipType.replace(/_/g, ' '), mx, my - 3);
        }
      });

      // Draw nodes
      nodes.forEach(n => {
        const r = getNodeRadius(n);
        const color = getNodeColor(n);
        const isSelected = n.id === selectedNodeId;

        // Glow for selected / critical
        if (isSelected || n.riskLevel === 'CRITICAL') {
          ctx.beginPath();
          const gradient = ctx.createRadialGradient(n.x, n.y, r * 0.5, n.x, n.y, r * 2.5);
          gradient.addColorStop(0, `rgba(${hexToRgb(color)},0.3)`);
          gradient.addColorStop(1, `rgba(${hexToRgb(color)},0)`);
          ctx.fillStyle = gradient;
          ctx.arc(n.x, n.y, r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = isSelected ? '#ffffff' : '#0f1117';
        ctx.lineWidth = isSelected ? 2.5 : 1.5;
        ctx.stroke();

        // Betweenness ring (structural brokers)
        if (n.betweennessCentrality > 0.6) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 4, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245,158,11,0.6)`;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([3, 2]);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Label
        if (showLabels) {
          ctx.font = `${isSelected ? 'bold ' : ''}10px var(--font-sans)`;
          ctx.fillStyle = isSelected ? '#ffffff' : 'rgba(226,232,240,0.85)';
          ctx.textAlign = 'center';
          //@ts-ignore
          ctx.fillText(n.label.split(' ')[0], n.x, n.y + r + 12);
        }
      });

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [filteredNodes, filteredEdges, selectedNodeId, colorMode, showLabels, dimensions, getNodeColor]);

  // Mouse interaction
  const getNodeAtPoint = (x: number, y: number) => {
    return nodesRef.current.find(n => {
      const r = getNodeRadius(n);
      const dx = n.x - x;
      const dy = n.y - y;
      return Math.sqrt(dx * dx + dy * dy) <= r + 4;
    }) || null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    const node = getNodeAtPoint(x, y);
    if (node) {
      isDraggingRef.current = true;
      dragNodeRef.current = node;
      node.fx = node.x;
      node.fy = node.y;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    if (isDraggingRef.current && dragNodeRef.current) {
      dragNodeRef.current.fx = x;
      dragNodeRef.current.fy = y;
    } else {
      const node = getNodeAtPoint(x, y);
      canvasRef.current!.style.cursor = node ? 'pointer' : 'default';
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragNodeRef.current) {
      dragNodeRef.current.fx = undefined;
      dragNodeRef.current.fy = undefined;
      const node = getNodeAtPoint(x, y);
      if (node) {
        const fullNode = filteredNodes.find(n => n.id === node.id) || null;
        onNodeSelect(fullNode);
      }
      dragNodeRef.current = null;
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full network-canvas">
      <canvas
        ref={canvasRef}
        width={dimensions.w}
        height={dimensions.h}
        className="w-full h-full"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { isDraggingRef.current = false; }}
      />
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result || typeof(result[1]) !== 'string' || typeof(result[2]) !== 'string' || typeof(result[3]) !== 'string') return '148,163,184';
  return `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`;
}
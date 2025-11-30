import React from 'react';
import { motion } from 'framer-motion';

// Mock data for nodes
const nodes = [
  { id: 1, label: 'Data Analysis', x: 50, y: 50, size: 40, color: 'bg-orange-accent' },
  { id: 2, label: 'Python', x: 30, y: 30, size: 30, color: 'bg-teal-accent' },
  { id: 3, label: 'SQL', x: 70, y: 30, size: 30, color: 'bg-purple-accent' },
  { id: 4, label: 'ML', x: 50, y: 15, size: 25, color: 'bg-blue-accent' },
  { id: 5, label: 'Statistics', x: 40, y: 70, size: 25, color: 'bg-gray-400' },
  { id: 6, label: 'BI Tools', x: 65, y: 75, size: 25, color: 'bg-gray-400' },
];

// Mock data for connections
const links = [
  { source: 1, target: 2 },
  { source: 1, target: 3 },
  { source: 1, target: 4 },
  { source: 1, target: 5 },
  { source: 1, target: 6 },
  { source: 2, target: 4 },
  { source: 3, target: 6 },
];

const SkillGraph: React.FC = () => {
  const getNodeById = (id: number) => nodes.find(n => n.id === id);

  return (
    <div className="w-full h-[500px] graph-background rounded-lg relative">
      <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ccc" />
          </marker>
        </defs>
        {links.map((link, i) => {
          const sourceNode = getNodeById(link.source);
          const targetNode = getNodeById(link.target);
          if (!sourceNode || !targetNode) return null;
          return (
            <motion.line
              key={i}
              x1={`${sourceNode.x}%`}
              y1={`${sourceNode.y}%`}
              x2={`${targetNode.x}%`}
              y2={`${targetNode.y}%`}
              stroke="#E5E7EB"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: i * 0.1 }}
            />
          );
        })}
      </svg>

      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className={`absolute ${node.color} rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg`}
          style={{
            width: node.size * 1.5,
            height: node.size * 1.5,
            top: `calc(${node.y}% - ${node.size * 0.75}px)`,
            left: `calc(${node.x}% - ${node.size * 0.75}px)`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.5 + node.id * 0.1 }}
          whileHover={{ scale: 1.1, zIndex: 10 }}
        >
          {node.label.split(' ').map(word => word.charAt(0)).join('')}
        </motion.div>
      ))}
    </div>
  );
};

export default SkillGraph;

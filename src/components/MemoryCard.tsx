import React from 'react';
import { motion } from 'framer-motion';
import { Card } from 'react-bootstrap';
import { Trash2, MapPin } from 'lucide-react';
import type { Locus } from '../types';

interface MemoryCardProps {
  locus: Locus;
  onDelete?: (id: string) => void;
  style?: React.CSSProperties;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ locus, onDelete, style }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 0.1
      }}
      whileHover={{ scale: 1.05 }}
      style={style}
    >
      <Card
        style={{
          width: '200px',
          minHeight: '150px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '10px',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
          color: 'white'
        }}
      >
        <Card.Body className="d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <Card.Title className="h6 mb-2 text-truncate">{locus.title}</Card.Title>
            {onDelete && (
              <button
                className="btn btn-sm p-0 text-muted"
                onClick={() => onDelete(locus.id)}
                style={{ background: 'none', border: 'none' }}
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <Card.Text className="flex-grow-1 small mb-3">
            {locus.content}
          </Card.Text>

          <div className="mt-auto">
            <div className="d-flex align-items-center text-muted small">
              <MapPin size={12} className="me-1" />
              <span>Spatial ID: ({locus.position.x.toFixed(1)}, {locus.position.y.toFixed(1)}, {locus.position.z.toFixed(1)})</span>
            </div>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );
};

export default MemoryCard;
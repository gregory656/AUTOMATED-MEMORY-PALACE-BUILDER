import { useState } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Locus } from '../types';

export const useSpatialLogic = () => {
  const [existingLoci, setExistingLoci] = useState<Locus[]>([]);

  const fetchExistingLoci = async () => {
    try {
      // For simplicity, we'll get all loci, but in production you'd want to limit this
      const q = query(collection(db, 'memories'));
      const querySnapshot = await getDocs(q);
      const loci: Locus[] = [];
      querySnapshot.forEach((doc) => {
        loci.push({ id: doc.id, ...doc.data() } as Locus);
      });
      setExistingLoci(loci);
    } catch {
      console.error('Error fetching existing loci');
    }
  };



  const calculateNextPosition = (): { x: number; y: number; z: number } => {
    const n = existingLoci.length;

    // Golden ratio spiral algorithm for 3D positioning
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const angle = n * 2 * Math.PI / goldenRatio;

    // Use Fibonacci sequence for radius to create natural spacing
    const radius = Math.sqrt(n) * 2; // Adjust multiplier for desired spacing

    // 3D spiral coordinates
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    const z = (n * 0.5) % 10; // Vary z-coordinate periodically

    return { x, y, z };
  };

  const addNewLocus = async (title: string, content: string, uid: string) => {
    const position = calculateNextPosition();

    // This would typically be handled by the component using this hook
    // but we're returning the position for the component to use
    return {
      title,
      content,
      position,
      uid,
      createdAt: new Date(),
    };
  };

  return {
    existingLoci,
    calculateNextPosition,
    addNewLocus,
    refreshLoci: fetchExistingLoci,
  };
};
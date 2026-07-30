import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FormulaCardProps {
  formula: ReactNode;
  delay?: number;
}

export function FormulaCard({ formula, delay = 0 }: FormulaCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ 
        type: 'spring', 
        stiffness: 260, 
        damping: 20,
        delay 
      }}
      className="bg-card border-2 border-primary/20 rounded-2xl p-8 shadow-md"
    >
      <div className="text-center font-mono text-lg">
        {formula}
      </div>
    </motion.div>
  );
}

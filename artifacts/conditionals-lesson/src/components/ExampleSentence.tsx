import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ExampleSentenceProps {
  ifClause: string;
  resultClause: string;
  delay?: number;
}

export function ExampleSentence({ ifClause, resultClause, delay = 0 }: ExampleSentenceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex flex-wrap items-center gap-3 text-lg leading-relaxed"
    >
      <span className="inline-block bg-accent/20 text-accent-foreground px-4 py-2 rounded-lg font-medium border border-accent/30">
        {ifClause}
      </span>
      <span className="text-muted-foreground">,</span>
      <span className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-lg font-medium border border-primary/30">
        {resultClause}
      </span>
    </motion.div>
  );
}

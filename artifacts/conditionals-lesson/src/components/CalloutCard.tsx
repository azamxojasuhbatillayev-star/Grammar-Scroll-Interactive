import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { Lightbulb } from 'lucide-react';

interface CalloutCardProps {
  title: string;
  children: ReactNode;
  delay?: number;
}

export function CalloutCard({ title, children, delay = 0 }: CalloutCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-muted/50 border border-border rounded-2xl p-6"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-lg mb-2">{title}</h4>
          <div className="text-muted-foreground leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

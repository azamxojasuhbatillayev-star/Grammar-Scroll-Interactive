import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

interface QuizQuestionProps {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  onAnswer: (isCorrect: boolean) => void;
}

export function QuizQuestion({ question, options, correctAnswer, explanation, onAnswer }: QuizQuestionProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const handleSelect = (index: number) => {
    if (answered) return;
    
    setSelected(index);
    setAnswered(true);
    const isCorrect = index === correctAnswer;
    onAnswer(isCorrect);
  };

  return (
    <div className="space-y-4">
      <h4 className="text-xl font-semibold">{question}</h4>
      
      <div className="grid gap-3">
        {options.map((option, index) => {
          const isSelected = selected === index;
          const isCorrect = index === correctAnswer;
          const showCorrect = answered && isCorrect;
          const showWrong = answered && isSelected && !isCorrect;

          return (
            <motion.button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={answered}
              whileHover={!answered ? { scale: 1.01 } : {}}
              whileTap={!answered ? { scale: 0.99 } : {}}
              className={`
                text-left px-5 py-4 rounded-xl border-2 transition-all
                ${showCorrect ? 'border-primary bg-primary/10' : ''}
                ${showWrong ? 'border-destructive bg-destructive/10' : ''}
                ${!answered && isSelected ? 'border-primary bg-primary/5' : ''}
                ${!answered && !isSelected ? 'border-border bg-card hover:border-primary/50' : ''}
                ${answered ? 'cursor-default' : 'cursor-pointer'}
              `}
              data-testid={`quiz-option-${index}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex-1">{option}</span>
                {showCorrect && <Check className="w-5 h-5 text-primary flex-shrink-0" />}
                {showWrong && <X className="w-5 h-5 text-destructive flex-shrink-0" />}
              </div>
            </motion.button>
          );
        })}
      </div>

      {answered && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl p-4 ${
            selected === correctAnswer
              ? 'bg-primary/10 border border-primary/30'
              : 'bg-muted/50 border border-border'
          }`}
        >
          <p className="text-sm text-muted-foreground">{explanation}</p>
        </motion.div>
      )}
    </div>
  );
}

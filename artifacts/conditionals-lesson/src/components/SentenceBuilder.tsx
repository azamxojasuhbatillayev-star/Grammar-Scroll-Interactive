import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SentenceBuilderProps {
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export function SentenceBuilder({ prompt, options, correctAnswer, explanation }: SentenceBuilderProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (option: string) => {
    if (!submitted) {
      setSelected(option);
    }
  };

  const handleSubmit = () => {
    if (selected) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
  };

  const isCorrect = selected === correctAnswer;

  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
      <h4 className="font-semibold text-lg">Complete the sentence:</h4>
      <p className="text-foreground text-lg">{prompt}</p>
      
      <div className="grid gap-3">
        {options.map((option, index) => {
          const isSelected = selected === option;
          const showResult = submitted && isSelected;
          const isWrong = showResult && !isCorrect;
          const isRight = showResult && isCorrect;

          return (
            <motion.button
              key={index}
              onClick={() => handleSelect(option)}
              disabled={submitted}
              whileHover={!submitted ? { scale: 1.01 } : {}}
              whileTap={!submitted ? { scale: 0.99 } : {}}
              className={`
                relative text-left px-5 py-4 rounded-xl border-2 transition-all
                ${isSelected ? 'border-primary bg-primary/5' : 'border-border bg-card'}
                ${isRight ? 'border-primary bg-primary/10' : ''}
                ${isWrong ? 'border-destructive bg-destructive/10' : ''}
                ${!submitted ? 'hover:border-primary/50 cursor-pointer' : 'cursor-default'}
                disabled:opacity-100
              `}
              data-testid={`option-${index}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex-1">{option}</span>
                {isRight && <Check className="w-5 h-5 text-primary flex-shrink-0" />}
                {isWrong && <X className="w-5 h-5 text-destructive flex-shrink-0" />}
              </div>
            </motion.button>
          );
        })}
      </div>

      {!submitted ? (
        <Button 
          onClick={handleSubmit} 
          disabled={!selected}
          className="w-full"
          data-testid="button-submit-answer"
        >
          Submit Answer
        </Button>
      ) : (
        <div className="space-y-3">
          <div className={`rounded-xl p-4 ${
            isCorrect 
              ? 'bg-primary/10 border border-primary/30' 
              : 'bg-destructive/10 border border-destructive/30'
          }`}>
            <p className={`font-semibold mb-1 ${
              isCorrect ? 'text-primary' : 'text-destructive'
            }`}>
              {isCorrect ? 'Correct!' : 'Not quite.'}
            </p>
            <p className="text-sm text-muted-foreground">{explanation}</p>
          </div>
          <Button 
            onClick={handleReset} 
            variant="outline"
            className="w-full"
            data-testid="button-try-again"
          >
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
}

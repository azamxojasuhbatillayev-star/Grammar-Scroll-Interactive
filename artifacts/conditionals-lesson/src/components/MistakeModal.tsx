import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertCircle, X, Check } from 'lucide-react';

interface MistakeModalProps {
  wrongExample: string;
  correctExample: string;
  explanation: string;
}

export function MistakeModal({ wrongExample, correctExample, explanation }: MistakeModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className="gap-2 hover:border-destructive hover:text-destructive transition-colors"
          data-testid="button-show-mistake"
        >
          <AlertCircle className="w-4 h-4" />
          Common Mistake
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Common Mistake to Avoid</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-destructive mb-1">Incorrect:</p>
                <p className="text-foreground">{wrongExample}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-primary/10 border border-primary/30 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-primary mb-1">Correct:</p>
                <p className="text-foreground">{correctExample}</p>
              </div>
            </div>
          </div>

          <div className="bg-muted/50 rounded-xl p-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {explanation}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

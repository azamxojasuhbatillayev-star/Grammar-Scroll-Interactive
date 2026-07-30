import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ProgressBar } from '@/components/ProgressBar';
import { SectionNav } from '@/components/SectionNav';
import { FormulaCard } from '@/components/FormulaCard';
import { ExampleSentence } from '@/components/ExampleSentence';
import { CalloutCard } from '@/components/CalloutCard';
import { MistakeModal } from '@/components/MistakeModal';
import { SentenceBuilder } from '@/components/SentenceBuilder';
import { QuizQuestion } from '@/components/QuizQuestion';

export default function Home() {
  const [quizScore, setQuizScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const totalQuestions = 5;

  const handleQuizAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
    setQuestionsAnswered(prev => prev + 1);
  };

  const quizQuestions = [
    {
      question: "If I _____ rich, I would buy a yacht.",
      options: ["am", "was", "were", "had been"],
      correctAnswer: 2,
      explanation: "Use 'were' (past simple) in the if-clause of a 2nd conditional, even with 'I'. This shows an imaginary present situation."
    },
    {
      question: "If she _____ studied harder, she would have passed the exam.",
      options: ["has", "had", "would have", "would"],
      correctAnswer: 1,
      explanation: "Use 'had' + past participle (past perfect) in the if-clause of a 3rd conditional to talk about imaginary past situations."
    },
    {
      question: "If he had left earlier, he _____ on time.",
      options: ["arrives", "would arrive", "would have arrived", "will arrive"],
      correctAnswer: 2,
      explanation: "Use 'would have' + past participle in the result clause of a 3rd conditional to show the imaginary past result."
    },
    {
      question: "If I had won the lottery last year, I _____ traveling around the world now.",
      options: ["would be", "would have been", "will be", "am"],
      correctAnswer: 0,
      explanation: "This is a mixed conditional: past condition (had won) → present result (would be). The past action would affect the present."
    },
    {
      question: "If I _____ allergic to cats, I would have adopted one when I was younger.",
      options: ["wasn't", "weren't", "hadn't been", "am not"],
      correctAnswer: 1,
      explanation: "This is a mixed conditional: present condition (weren't) → past result (would have adopted). Use past simple for the ongoing present state."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <ProgressBar />
      <SectionNav />

      {/* Hero Section */}
      <section className="min-h-[100dvh] flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-7xl md:text-8xl font-bold leading-tight mb-6">
              Master the
              <br />
              <span className="text-primary">Conditionals</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            A complete guide to understanding and using 2nd, 3rd, and Mixed Conditionals in English
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-muted/50 rounded-2xl p-8 max-w-2xl mx-auto border border-border"
          >
            <p className="text-lg leading-relaxed text-foreground">
              This lesson covers how to talk about imaginary situations in the present, past, and how they connect. 
              You'll learn the structures, practice with examples, and test your knowledge with interactive exercises.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-12"
          >
            <ChevronDown className="w-8 h-8 text-muted-foreground mx-auto animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* 2nd Conditional Section */}
      <section id="second" className="py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h2 className="text-5xl md:text-6xl font-bold">2nd Conditional</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Imaginary present or future situations
            </p>
          </motion.div>

          <FormulaCard 
            formula={
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground uppercase tracking-wide mb-4">Formula</div>
                <div className="text-xl">
                  <span className="text-accent-foreground bg-accent/20 px-3 py-1 rounded">If + past simple</span>
                  <span className="mx-3">,</span>
                  <span className="text-primary bg-primary/20 px-3 py-1 rounded">would + infinitive</span>
                </div>
              </div>
            }
          />

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Examples</h3>
            <div className="space-y-4">
              <ExampleSentence 
                ifClause="If I had more time"
                resultClause="I would learn to play the piano"
                delay={0}
              />
              <ExampleSentence 
                ifClause="If she were CEO"
                resultClause="she would change the company culture"
                delay={0.1}
              />
              <ExampleSentence 
                ifClause="If we lived in Paris"
                resultClause="we would visit museums every weekend"
                delay={0.2}
              />
              <ExampleSentence 
                ifClause="If they didn't work so hard"
                resultClause="they would have more free time"
                delay={0.3}
              />
            </div>
          </div>

          <CalloutCard title="Use it when..." delay={0.2}>
            <ul className="space-y-2">
              <li>• You want to imagine a different present situation</li>
              <li>• You're talking about hypothetical future events that are unlikely</li>
              <li>• You're giving advice in a polite way ("If I were you, I would...")</li>
            </ul>
          </CalloutCard>

          <div className="flex justify-center">
            <MistakeModal 
              wrongExample="If I would have more money, I would buy a car."
              correctExample="If I had more money, I would buy a car."
              explanation="Never use 'would' in the if-clause of a 2nd conditional. Always use past simple in the if-clause, and 'would' + infinitive in the result clause."
            />
          </div>

          <SentenceBuilder 
            prompt="If I _____ a millionaire, I would donate to charity."
            options={[
              "am",
              "was",
              "were",
              "will be"
            ]}
            correctAnswer="were"
            explanation="Use 'were' for all subjects in 2nd conditional to show it's hypothetical. While 'was' is sometimes used in informal speech, 'were' is grammatically correct."
          />
        </div>
      </section>

      {/* 3rd Conditional Section */}
      <section id="third" className="py-24 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h2 className="text-5xl md:text-6xl font-bold">3rd Conditional</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Imaginary past situations and their results
            </p>
          </motion.div>

          <FormulaCard 
            formula={
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground uppercase tracking-wide mb-4">Formula</div>
                <div className="text-xl">
                  <span className="text-accent-foreground bg-accent/20 px-3 py-1 rounded">If + past perfect</span>
                  <span className="mx-3">,</span>
                  <span className="text-primary bg-primary/20 px-3 py-1 rounded">would have + past participle</span>
                </div>
              </div>
            }
          />

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Examples</h3>
            <div className="space-y-4">
              <ExampleSentence 
                ifClause="If I had studied medicine"
                resultClause="I would have become a doctor"
                delay={0}
              />
              <ExampleSentence 
                ifClause="If she had known about the meeting"
                resultClause="she would have attended"
                delay={0.1}
              />
              <ExampleSentence 
                ifClause="If we had left earlier"
                resultClause="we would have caught the train"
                delay={0.2}
              />
              <ExampleSentence 
                ifClause="If they hadn't met at university"
                resultClause="they would never have married"
                delay={0.3}
              />
            </div>
          </div>

          <CalloutCard title="Use it when..." delay={0.2}>
            <ul className="space-y-2">
              <li>• You're talking about how the past could have been different</li>
              <li>• You're expressing regret about something that didn't happen</li>
              <li>• You're imagining alternative outcomes to past events</li>
            </ul>
          </CalloutCard>

          <div className="flex justify-center">
            <MistakeModal 
              wrongExample="If I would have known, I would have helped you."
              correctExample="If I had known, I would have helped you."
              explanation="Never use 'would have' in the if-clause. Always use past perfect (had + past participle) in the if-clause of a 3rd conditional."
            />
          </div>

          <SentenceBuilder 
            prompt="If they _____ the weather forecast, they wouldn't have gone hiking."
            options={[
              "checked",
              "have checked",
              "had checked",
              "would check"
            ]}
            correctAnswer="had checked"
            explanation="Use past perfect (had + past participle) in the if-clause when talking about imaginary past situations. 'Had checked' shows this is a completed action in the past that didn't happen."
          />
        </div>
      </section>

      {/* Mixed Conditionals Section */}
      <section id="mixed" className="py-24 px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h2 className="text-5xl md:text-6xl font-bold">Mixed Conditionals</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connecting past and present in hypothetical situations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <FormulaCard 
              formula={
                <div className="space-y-3">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Type 1: Past → Present</div>
                  <div className="text-base">
                    <div className="text-accent-foreground bg-accent/20 px-2 py-1 rounded mb-2">If + past perfect</div>
                    <div className="text-primary bg-primary/20 px-2 py-1 rounded">would + infinitive</div>
                  </div>
                </div>
              }
              delay={0}
            />
            <FormulaCard 
              formula={
                <div className="space-y-3">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Type 2: Present → Past</div>
                  <div className="text-base">
                    <div className="text-accent-foreground bg-accent/20 px-2 py-1 rounded mb-2">If + past simple</div>
                    <div className="text-primary bg-primary/20 px-2 py-1 rounded">would have + past participle</div>
                  </div>
                </div>
              }
              delay={0.1}
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Type 1: Past condition → Present result</h3>
            <p className="text-muted-foreground">A past action affecting the present</p>
            <div className="space-y-4">
              <ExampleSentence 
                ifClause="If I had studied harder at school"
                resultClause="I would have a better job now"
                delay={0}
              />
              <ExampleSentence 
                ifClause="If she had moved to London"
                resultClause="she would be living there today"
                delay={0.1}
              />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Type 2: Present condition → Past result</h3>
            <p className="text-muted-foreground">A present state affecting what happened in the past</p>
            <div className="space-y-4">
              <ExampleSentence 
                ifClause="If I weren't afraid of heights"
                resultClause="I would have climbed that mountain last summer"
                delay={0}
              />
              <ExampleSentence 
                ifClause="If he liked spicy food"
                resultClause="he would have enjoyed the Thai restaurant we went to"
                delay={0.1}
              />
            </div>
          </div>

          <CalloutCard title="Use mixed conditionals when..." delay={0.2}>
            <ul className="space-y-2">
              <li>• A past event has a present consequence (Type 1)</li>
              <li>• A present characteristic or state would have changed a past outcome (Type 2)</li>
              <li>• You need to show the connection between different time periods</li>
            </ul>
          </CalloutCard>

          <div className="bg-card border-2 border-primary/20 rounded-2xl p-8 space-y-6">
            <h3 className="text-2xl font-semibold text-center">Quick Quiz: Which type?</h3>
            <div className="space-y-8">
              <QuizQuestion 
                question="If I had saved more money, I _____ traveling right now."
                options={[
                  "would be",
                  "would have been",
                  "will be",
                  "am"
                ]}
                correctAnswer={0}
                explanation="Past → Present mixed conditional. The past action (not saving) affects the present (can't travel now)."
                onAnswer={handleQuizAnswer}
              />
              <QuizQuestion 
                question="If she _____ more organized, she wouldn't have missed the deadline yesterday."
                options={[
                  "was",
                  "were",
                  "had been",
                  "is"
                ]}
                correctAnswer={1}
                explanation="Present → Past mixed conditional. Her present characteristic (not being organized) affected the past outcome."
                onAnswer={handleQuizAnswer}
              />
              <QuizQuestion 
                question="If they had bought that house in 2010, they _____ very wealthy now."
                options={[
                  "would have been",
                  "would be",
                  "will be",
                  "are"
                ]}
                correctAnswer={1}
                explanation="Past → Present mixed conditional. The past decision affects their current financial state."
                onAnswer={handleQuizAnswer}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-24 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h2 className="text-5xl md:text-6xl font-bold">Watch & Learn</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive video explanation by English with Lucy
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.8, 
              ease: [0.22, 1, 0.36, 1]
            }}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-xl"
          >
            <div className="aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/VNGc-3OP9X0"
                title="Second, Third and Mixed Conditionals"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="p-6 bg-muted/50">
              <h3 className="font-semibold text-lg mb-2">Second, Third and Mixed Conditionals</h3>
              <p className="text-sm text-muted-foreground">
                This video provides clear explanations and additional examples to reinforce your understanding of all three conditional types.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final Quiz Section */}
      <section id="quiz" className="py-24 px-6">
        <div className="max-w-4xl mx-auto space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <h2 className="text-5xl md:text-6xl font-bold">Practice Quiz</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Test your knowledge with these questions
            </p>
          </motion.div>

          {questionsAnswered < totalQuestions && (
            <div className="bg-primary/10 rounded-2xl p-6 text-center border border-primary/30">
              <div className="text-sm text-muted-foreground mb-2">Progress</div>
              <div className="flex items-center justify-center gap-2 mb-3">
                {Array.from({ length: totalQuestions }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      i < questionsAnswered ? 'bg-primary' : 'bg-border'
                    }`}
                  />
                ))}
              </div>
              <div className="text-2xl font-bold">
                {questionsAnswered} / {totalQuestions}
              </div>
            </div>
          )}

          <div className="space-y-12">
            {quizQuestions.map((q, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8"
              >
                <div className="text-sm text-muted-foreground mb-4">Question {index + 1}</div>
                <QuizQuestion {...q} onAnswer={handleQuizAnswer} />
              </motion.div>
            ))}
          </div>

          {questionsAnswered === totalQuestions && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className={`rounded-2xl p-12 text-center border-2 ${
                quizScore >= 4
                  ? 'bg-primary/10 border-primary'
                  : quizScore >= 3
                  ? 'bg-accent/10 border-accent'
                  : 'bg-muted border-border'
              }`}
            >
              <h3 className="text-4xl font-bold mb-4">
                {quizScore >= 4 ? 'Excellent!' : quizScore >= 3 ? 'Good effort!' : 'Keep practicing!'}
              </h3>
              <p className="text-2xl mb-6">
                You scored <span className="font-bold text-primary">{quizScore}</span> out of {totalQuestions}
              </p>
              <p className="text-muted-foreground max-w-md mx-auto">
                {quizScore >= 4
                  ? 'You have a strong grasp of conditionals. Well done!'
                  : quizScore >= 3
                  ? 'You understand the basics. Review the sections above to master the details.'
                  : 'Review the lesson sections above and try again. Practice makes perfect!'}
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">English Grammar Essentials</h3>
              <p className="text-muted-foreground">Making grammar learnable, one lesson at a time</p>
            </div>
            <div className="flex gap-8 text-sm">
              <button 
                onClick={() => document.getElementById('second')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                2nd Conditional
              </button>
              <button 
                onClick={() => document.getElementById('third')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                3rd Conditional
              </button>
              <button 
                onClick={() => document.getElementById('mixed')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Mixed
              </button>
              <button 
                onClick={() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Quiz
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

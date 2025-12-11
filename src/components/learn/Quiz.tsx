"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, XCircle, ArrowRight, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
    id: number;
    text: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
}

export function Quiz({ data }: { data: string }) {
    let questions: Question[] = [];
    try {
        questions = JSON.parse(data);
    } catch (e) {
        console.error("Failed to parse quiz data", e);
    }

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [hearts, setHearts] = useState(3);

    if (questions.length === 0) {
        return <div>Error loading quiz.</div>;
    }

    const currentQuestion = questions[currentQuestionIndex];

    const handleOptionClick = (index: number) => {
        if (isAnswered) return;
        setSelectedOption(index);
    };

    const handleSubmit = () => {
        setIsAnswered(true);
        if (selectedOption === currentQuestion.correctAnswer) {
            setScore(score + 1);
            // Play success sound (optional)
        } else {
            setHearts(Math.max(0, hearts - 1));
            // Play error sound (optional)
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1 && hearts > 0) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            setShowResults(true);
        }
    };

    if (showResults || hearts === 0) {
        return (
            <div className="text-center p-8 bg-card rounded-xl border border-border">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mb-6 inline-flex p-4 rounded-full bg-primary/10"
                >
                    {hearts > 0 ? (
                        <CheckCircle2 className="h-12 w-12 text-primary" />
                    ) : (
                        <XCircle className="h-12 w-12 text-red-500" />
                    )}
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">
                    {hearts > 0 ? "Quiz Completed!" : "Out of Hearts!"}
                </h3>
                <p className="text-muted-foreground mb-6">
                    You scored {score} out of {questions.length}
                </p>
                <Button onClick={() => window.location.reload()}>Try Again</Button>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            {/* Header with Progress and Hearts */}
            <div className="mb-8 flex items-center justify-between gap-4">
                <div className="flex-1">
                    <div className="h-4 w-full bg-muted rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                    </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 dark:bg-red-900/20 rounded-full text-red-500 border border-red-100 dark:border-red-900/30">
                    <Heart className="h-5 w-5 fill-current animate-pulse" />
                    <span className="font-bold text-lg">{hearts}</span>
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestionIndex}
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8"
                >
                    <div>
                        <h2 className="text-2xl font-bold leading-tight">{currentQuestion.text}</h2>
                    </div>

                    <div className="grid gap-3">
                        {currentQuestion.options.map((option, index) => {
                            let optionStyle = "border-2 border-border hover:bg-muted/50 hover:border-muted-foreground/20";

                            if (isAnswered) {
                                if (index === currentQuestion.correctAnswer) {
                                    optionStyle = "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400";
                                } else if (index === selectedOption && index !== currentQuestion.correctAnswer) {
                                    optionStyle = "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400";
                                } else {
                                    optionStyle = "opacity-50 border-transparent";
                                }
                            } else if (selectedOption === index) {
                                optionStyle = "border-primary bg-primary/5 text-primary ring-1 ring-primary";
                            }

                            return (
                                <motion.button
                                    key={index}
                                    whileHover={!isAnswered ? { scale: 1.01 } : {}}
                                    whileTap={!isAnswered ? { scale: 0.99 } : {}}
                                    onClick={() => handleOptionClick(index)}
                                    disabled={isAnswered}
                                    className={cn(
                                        "w-full p-5 rounded-xl text-left font-medium transition-all flex justify-between items-center text-lg",
                                        optionStyle
                                    )}
                                >
                                    <span>{option}</span>
                                    {isAnswered && index === currentQuestion.correctAnswer && (
                                        <CheckCircle2 className="h-6 w-6 text-green-500" />
                                    )}
                                    {isAnswered && index === selectedOption && index !== currentQuestion.correctAnswer && (
                                        <XCircle className="h-6 w-6 text-red-500" />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Bottom Sheet Feedback */}
            <AnimatePresence>
                {isAnswered && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className={cn(
                            "fixed bottom-0 left-0 right-0 p-6 border-t shadow-lg z-50",
                            selectedOption === currentQuestion.correctAnswer
                                ? "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-900"
                                : "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-900"
                        )}
                    >
                        <div className="max-w-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-start gap-4">
                                <div className={cn(
                                    "p-3 rounded-full shrink-0",
                                    selectedOption === currentQuestion.correctAnswer
                                        ? "bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400"
                                        : "bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400"
                                )}>
                                    {selectedOption === currentQuestion.correctAnswer
                                        ? <CheckCircle2 className="h-8 w-8" />
                                        : <XCircle className="h-8 w-8" />
                                    }
                                </div>
                                <div>
                                    <h3 className={cn(
                                        "text-xl font-bold mb-1",
                                        selectedOption === currentQuestion.correctAnswer
                                            ? "text-green-800 dark:text-green-300"
                                            : "text-red-800 dark:text-red-300"
                                    )}>
                                        {selectedOption === currentQuestion.correctAnswer ? "Excellent!" : "Incorrect"}
                                    </h3>
                                    <p className={cn(
                                        "text-sm",
                                        selectedOption === currentQuestion.correctAnswer
                                            ? "text-green-700 dark:text-green-400"
                                            : "text-red-700 dark:text-red-400"
                                    )}>
                                        {currentQuestion.explanation}
                                    </p>
                                </div>
                            </div>
                            <Button
                                onClick={handleNext}
                                size="lg"
                                className={cn(
                                    "w-full md:w-auto min-w-[150px] font-bold text-lg",
                                    selectedOption === currentQuestion.correctAnswer
                                        ? "bg-green-600 hover:bg-green-700 text-white"
                                        : "bg-red-600 hover:bg-red-700 text-white"
                                )}
                            >
                                {currentQuestionIndex === questions.length - 1 ? "Finish" : "Continue"}
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Check Button (only visible when not answered) */}
            {!isAnswered && (
                <div className="mt-8 pt-6 border-t border-border">
                    <Button
                        onClick={handleSubmit}
                        className="w-full font-bold text-lg h-12 uppercase tracking-wide"
                        disabled={selectedOption === null}
                    >
                        Check Answer
                    </Button>
                </div>
            )}
        </div>
    );
}

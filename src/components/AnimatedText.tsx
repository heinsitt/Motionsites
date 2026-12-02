import { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'motion/react';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-20" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, wordIdx) => {
        const wordStartIndex = runningIndex;
        runningIndex += word.length + 1;

        return (
          <span key={`word-${wordIdx}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIdx) => {
              const globalIdx = wordStartIndex + charIdx;
              const start = globalIdx / totalChars;
              const end = Math.min(1, (globalIdx + 1) / totalChars);

              return (
                <AnimatedChar
                  key={`char-${globalIdx}`}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
            {wordIdx < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        );
      })}
    </p>
  );
}

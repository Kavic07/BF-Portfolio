import { useEffect, useState } from "react";

const Typewriter = ({
  words,
  speed = 120,
  pause = 1500,
  fadeDuration = 500,
  className = "",
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    let timeout;
    const word = words[wordIndex];

    // typing
    if (charIndex < word.length && !fade) {
      timeout = setTimeout(() => setCharIndex((prev) => prev + 1), speed);
    }

    // pause after typing
    else if (charIndex === word.length && !fade) {
      timeout = setTimeout(() => setFade(true), pause);
    }

    // fade out, then move to next word
    else if (fade) {
      timeout = setTimeout(() => {
        setFade(false);
        setCharIndex(0);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, fadeDuration);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, fade, wordIndex, words, speed, pause, fadeDuration]);

  return (
    <span className={`border-r-2 border-white pr-1 animate-pulse ${className}`}>
      {words[wordIndex].slice(0, charIndex)}
    </span>
  );
};

export default Typewriter;

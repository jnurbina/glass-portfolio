"use client";

import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

interface LinkItemProps {
  title: string;
  isSelected: boolean;
  onMouseEnter: () => void;
  onClick: () => void;
}

const LinkItem = forwardRef<HTMLButtonElement, LinkItemProps>(({ title, isSelected, onMouseEnter, onClick }, ref) => {
  const glowColor = isSelected ? 'rgba(0, 255, 255, 0.8)' : 'rgba(0, 150, 255, 0.7)';

  return (
    <motion.button
      ref={ref}
      type="button"
      tabIndex={isSelected ? 0 : -1}
      className="block text-left text-2xl font-display text-white no-underline py-2 cursor-pointer transition-all duration-300 ease-out outline-none text-shadow-glow focus-visible:underline focus-visible:decoration-cyan-300 focus-visible:underline-offset-8"
      style={{
        '--glow-color': glowColor,
      } as React.CSSProperties & { '--glow-color': string }}
      whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
      whileFocus={{
        scale: 1.1,
        '--glow-color': 'rgba(0, 255, 255, 0.9)',
        transition: { duration: 0.2 }
      }}
      animate={{ 
        scale: isSelected ? 1.1 : 1,
        '--glow-color': glowColor,
      }}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
    >
      {title}
    </motion.button>
  );
});

LinkItem.displayName = 'LinkItem';

export { LinkItem };
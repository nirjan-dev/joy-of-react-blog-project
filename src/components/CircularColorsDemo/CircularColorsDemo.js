'use client';
import React from 'react';
import clsx from 'clsx';
import {
  Play,
  Pause,
  RotateCcw,
} from 'react-feather';

import Card from '@/components/Card';
import VisuallyHidden from '@/components/VisuallyHidden';
import {motion} from 'framer-motion'

import styles from './CircularColorsDemo.module.css';

const COLORS = [
  { label: 'red', value: 'hsl(348deg 100% 60%)' },
  { label: 'yellow', value: 'hsl(50deg 100% 55%)' },
  { label: 'blue', value: 'hsl(235deg 100% 65%)' },
];

function CircularColorsDemo() {
  const [timeElapsed, setTimeElapsed] = React.useState(0);
  const [isTimerActive, setIsTimerActive] = React.useState(false);
  const id = React.useId()

  React.useEffect(() => {
    if (!isTimerActive){
       return
    }

    const timer = setInterval(() => {
      setTimeElapsed((lastTimeElapsed) => lastTimeElapsed + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [isTimerActive])

  function handleTogglePlayClick(){
    setIsTimerActive(!isTimerActive)
  }

  function handleResetClick(){
    setIsTimerActive(false)
    setTimeElapsed(0)
  }

  function getColor(timeElapsed){
    const colorIndex = timeElapsed % COLORS.length
    return COLORS[colorIndex]
  }

  const selectedColor = getColor(timeElapsed)

  const TogglePlayButtonIcon = isTimerActive ? Pause : Play
  const TogglePlayButtonText = isTimerActive ? 'Pause' : 'Play'

  return (
    <Card as="section" className={styles.wrapper}>
      <ul className={styles.colorsWrapper}>
        {COLORS.map((color, index) => {
          const isSelected =
            color.value === selectedColor.value;

          return (
            <li
              className={styles.color}
              key={index}
            >
              {isSelected && (
                <motion.div
                layoutId={id}
                  className={
                    styles.selectedColorOutline
                  }
                />
              )}
              <div
                className={clsx(
                  styles.colorBox,
                  isSelected &&
                    styles.selectedColorBox
                )}
                style={{
                  backgroundColor: color.value,
                }}
              >
                <VisuallyHidden>
                  {color.label}
                </VisuallyHidden>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={styles.timeWrapper}>
        <dl className={styles.timeDisplay}>
          <dt>Time Elapsed</dt>
          <dd>{timeElapsed}</dd>
        </dl>
        <div className={styles.actions}>
          <button onClick={handleTogglePlayClick}>
            <TogglePlayButtonIcon />
            <VisuallyHidden>{TogglePlayButtonText}</VisuallyHidden>
          </button>
          <button onClick={handleResetClick}>
            <RotateCcw />
            <VisuallyHidden>Reset</VisuallyHidden>
          </button>
        </div>
      </div>
    </Card>
  );
}

export default CircularColorsDemo;

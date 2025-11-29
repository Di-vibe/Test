import React, { useEffect, useState } from 'react';

// --- Constants ---
const BIRD_SIZE = 20;
const GAME_WIDTH = 500;
const GAME_HEIGHT = 500;
const GRAVITY = 6;
const JUMP_HEIGHT = 100;
const OBSTACLE_WIDTH = 40;
const OBSTACLE_GAP = 200;

const App = () => {
  const [birdPosition, setBirdPosition] = useState(250);
  const [gameHasStarted, setGameHasStarted] = useState(false);
  const [obstacleHeight, setObstacleHeight] = useState(100);
  const [obstacleLeft, setObstacleLeft] = useState(GAME_WIDTH - OBSTACLE_WIDTH);
  const [score, setScore] = useState(0);

  // --- Game Loop ---
  useEffect(() => {
    let timeId;
    if (gameHasStarted && birdPosition < GAME_HEIGHT - BIRD_SIZE) {
      timeId = setInterval(() => {
        setBirdPosition((birdPosition) => birdPosition + GRAVITY);
      }, 24);
    }
    return () => clearInterval(timeId);
  }, [birdPosition, gameHasStarted]);

  // --- Obstacle Movement ---
  useEffect(() => {
    let obstacleId;
    if (gameHasStarted && obstacleLeft >= -OBSTACLE_WIDTH) {
      obstacleId = setInterval(() => {
        setObstacleLeft((obstacleLeft) => obstacleLeft - 5);
      }, 24);

      return () => clearInterval(obstacleId);
    } else if (gameHasStarted) {
      // Reset Obstacle
      setObstacleLeft(GAME_WIDTH - OBSTACLE_WIDTH);
      setObstacleHeight(Math.floor(Math.random() * (GAME_HEIGHT - OBSTACLE_GAP)));
      setScore((score) => score + 1);
    }
  }, [gameHasStarted, obstacleLeft]);

  // --- Collision Detection ---
  useEffect(() => {
    const hasCollidedWithTopObstacle =
      birdPosition >= 0 && birdPosition < obstacleHeight;
    const hasCollidedWithBottomObstacle =
      birdPosition <= 500 && birdPosition >= 500 - (500 - OBSTACLE_GAP - obstacleHeight);

    if (
      obstacleLeft >= 0 &&
      obstacleLeft <= OBSTACLE_WIDTH &&
      (hasCollidedWithTopObstacle || hasCollidedWithBottomObstacle)
    ) {
      setGameHasStarted(false);
      setScore(0);
      setBirdPosition(250);
    }
  }, [birdPosition, obstacleHeight, obstacleLeft]);

  // --- Controls ---
  const handleClick = () => {
    let newBirdPosition = birdPosition - JUMP_HEIGHT;
    if (!gameHasStarted) {
      setGameHasStarted(true);
    } else if (newBirdPosition < 0) {
      setBirdPosition(0);
    } else {
      setBirdPosition(newBirdPosition);
    }
  };

  return (
    <div style={styles.container} onClick={handleClick}>
      <div style={styles.gameBox}>
        {/* Top Obstacle */}
        <div
          style={{
            ...styles.obstacle,
            top: 0,
            width: OBSTACLE_WIDTH,
            height: obstacleHeight,
            left: obstacleLeft,
          }}
        />

        {/* Bottom Obstacle */}
        <div
          style={{
            ...styles.obstacle,
            top: 500 - (obstacleHeight + OBSTACLE_GAP),
            width: OBSTACLE_WIDTH,
            height: 500 - OBSTACLE_GAP - obstacleHeight,
            left: obstacleLeft,
            transform: 'rotate(180deg)', // Optional visual flair
          }}
        />

        {/* The Bird */}
        <div
          style={{
            ...styles.bird,
            top: birdPosition,
          }}
        />

        {/* Score and Start Overlay */}
        <div style={styles.scoreDisplay}>Score: {score}</div>
        {!gameHasStarted && <div style={styles.startMessage}>Click To Start</div>}
      </div>
    </div>
  );
};

// --- CSS Styles (Inline for portability) ---
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#333',
    overflow: 'hidden',
  },
  gameBox: {
    position: 'relative',
    width: '500px',
    height: '500px',
    backgroundColor: 'skyblue',
    overflow: 'hidden',
    border: '2px solid black',
  },
  bird: {
    position: 'absolute',
    backgroundColor: 'yellow',
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    left: '50px', // Bird stays at fixed X, world moves around it
    transition: 'top 0.1s ease-in-out', // Smooths the jump animation
  },
  obstacle: {
    position: 'absolute',
    backgroundColor: 'green',
  },
  scoreDisplay: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    fontSize: '24px',
    fontWeight: 'bold',
    color: 'white',
    zIndex: 10,
  },
  startMessage: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: 'rgba(0,0,0,0.5)',
    color: 'white',
    padding: '20px',
    borderRadius: '10px',
    fontSize: '20px',
    cursor: 'pointer',
    zIndex: 20,
  },
};

export default App;

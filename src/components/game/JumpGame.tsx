"use client";

import { useRef, useEffect, useCallback } from "react";

interface JumpGameProps {
  onScoreChange: (score: number) => void;
  onGameOver: (score: number) => void;
  isRunning: boolean;
}

const CANVAS_W = 480;
const CANVAS_H = 200;
const GROUND_Y = 170;
const PLAYER_SIZE = 24;
const GRAVITY = 0.6;
const JUMP_FORCE = -11;
const OBSTACLE_W = 16;
const MIN_OBSTACLE_H = 24;
const MAX_OBSTACLE_H = 50;
const BASE_SPEED = 4;

interface GameState {
  playerY: number;
  velocityY: number;
  isJumping: boolean;
  obstacles: { x: number; h: number }[];
  score: number;
  frameCount: number;
  speed: number;
  gameOver: boolean;
}

export function JumpGame({ onScoreChange, onGameOver, isRunning }: JumpGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<GameState>({
    playerY: GROUND_Y - PLAYER_SIZE,
    velocityY: 0,
    isJumping: false,
    obstacles: [],
    score: 0,
    frameCount: 0,
    speed: BASE_SPEED,
    gameOver: false,
  });
  const rafRef = useRef<number>(0);

  const resetGame = useCallback(() => {
    stateRef.current = {
      playerY: GROUND_Y - PLAYER_SIZE,
      velocityY: 0,
      isJumping: false,
      obstacles: [],
      score: 0,
      frameCount: 0,
      speed: BASE_SPEED,
      gameOver: false,
    };
  }, []);

  const jump = useCallback(() => {
    const s = stateRef.current;
    if (s.gameOver) {
      resetGame();
      return;
    }
    if (!s.isJumping) {
      s.velocityY = JUMP_FORCE;
      s.isJumping = true;
    }
  }, [resetGame]);

  useEffect(() => {
    if (!isRunning) return;
    resetGame();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const style = getComputedStyle(document.documentElement);
    const accentColor = style.getPropertyValue("--accent").trim();
    const textColor = style.getPropertyValue("--text-primary").trim();
    const mutedColor = style.getPropertyValue("--text-muted").trim();
    const borderColor = style.getPropertyValue("--border-default").trim();
    const bgColor = style.getPropertyValue("--surface-raised").trim() || "#1c1c24";

    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        jump();
      }
    };
    const handleClick = () => jump();

    window.addEventListener("keydown", handleKey);
    canvas.addEventListener("click", handleClick);

    const loop = () => {
      const s = stateRef.current;
      if (!isRunning) return;

      if (!s.gameOver) {
        // Physics
        s.velocityY += GRAVITY;
        s.playerY += s.velocityY;

        if (s.playerY >= GROUND_Y - PLAYER_SIZE) {
          s.playerY = GROUND_Y - PLAYER_SIZE;
          s.velocityY = 0;
          s.isJumping = false;
        }

        // Obstacles
        s.frameCount++;
        const spawnInterval = Math.max(60, 120 - Math.floor(s.score / 5));
        if (s.frameCount % spawnInterval === 0) {
          const h = MIN_OBSTACLE_H + Math.random() * (MAX_OBSTACLE_H - MIN_OBSTACLE_H);
          s.obstacles.push({ x: CANVAS_W, h });
        }

        for (const obs of s.obstacles) {
          obs.x -= s.speed;
        }
        s.obstacles = s.obstacles.filter((o) => o.x > -OBSTACLE_W);

        // Score
        for (const obs of s.obstacles) {
          if (Math.abs(obs.x - 40) < 1) {
            s.score++;
            onScoreChange(s.score);
          }
        }

        // Speed increase
        s.speed = BASE_SPEED + s.score * 0.15;

        // Collision (AABB)
        const px = 32;
        const py = s.playerY;
        const pw = PLAYER_SIZE - 4;
        const ph = PLAYER_SIZE;
        for (const obs of s.obstacles) {
          const ox = obs.x;
          const oy = GROUND_Y - obs.h;
          const ow = OBSTACLE_W;
          const oh = obs.h;
          if (px < ox + ow && px + pw > ox && py < oy + oh && py + ph > oy) {
            s.gameOver = true;
            onGameOver(s.score);
            break;
          }
        }
      }

      // Draw
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

      // Ground
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(CANVAS_W, GROUND_Y);
      ctx.stroke();

      // Dashes on ground
      ctx.setLineDash([4, 8]);
      ctx.strokeStyle = mutedColor;
      ctx.lineWidth = 0.5;
      const dashOffset = -(s.frameCount * s.speed) % 12;
      ctx.lineDashOffset = dashOffset;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y + 8);
      ctx.lineTo(CANVAS_W, GROUND_Y + 8);
      ctx.stroke();
      ctx.setLineDash([]);

      // Player
      ctx.fillStyle = accentColor;
      const px = 32;
      ctx.beginPath();
      ctx.roundRect(px, s.playerY, PLAYER_SIZE, PLAYER_SIZE, 4);
      ctx.fill();

      // Player eye
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.arc(px + PLAYER_SIZE - 6, s.playerY + 8, 3, 0, Math.PI * 2);
      ctx.fill();

      // Obstacles
      for (const obs of s.obstacles) {
        ctx.fillStyle = textColor;
        ctx.beginPath();
        ctx.roundRect(obs.x, GROUND_Y - obs.h, OBSTACLE_W, obs.h, 3);
        ctx.fill();
      }

      // Score
      ctx.fillStyle = mutedColor;
      ctx.font = "12px monospace";
      ctx.textAlign = "right";
      ctx.fillText(`${s.score}`, CANVAS_W - 12, 20);

      // Game over text
      if (s.gameOver) {
        ctx.fillStyle = textColor;
        ctx.font = "bold 16px monospace";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", CANVAS_W / 2, CANVAS_H / 2 - 10);
        ctx.fillStyle = mutedColor;
        ctx.font = "11px monospace";
        ctx.fillText("Click or Space to restart", CANVAS_W / 2, CANVAS_H / 2 + 12);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("keydown", handleKey);
      canvas.removeEventListener("click", handleClick);
    };
  }, [isRunning, jump, onScoreChange, onGameOver, resetGame]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_W}
      height={CANVAS_H}
      className="w-full rounded-lg border border-border-default"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

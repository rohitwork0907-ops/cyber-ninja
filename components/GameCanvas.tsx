
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type Phaser from "phaser";
import type { Difficulty } from "@/game/GameScene";

type TouchInput = {
  left: boolean;
  right: boolean;
  jump: boolean;
  shoot: boolean;
};

export default function GameCanvas() {
  const shellRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const touchRef = useRef<TouchInput>({
    left: false,
    right: false,
    jump: false,
    shoot: false,
  });

  const [ready, setReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [levelIndex, setLevelIndex] = useState(0);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const selectDifficulty = useCallback((next: Difficulty) => {
    setDifficulty(next);
    gameRef.current?.events.emit("set-difficulty", next);
  }, []);

  const selectLevel = useCallback((nextIndex: number) => {
    setLevelIndex(nextIndex);
    gameRef.current?.events.emit("set-level", nextIndex);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (shellRef.current?.requestFullscreen) {
        await shellRef.current.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen errors if blocked by browser policy.
    }
  }, []);

  const updateTouch = useCallback((next: Partial<TouchInput>) => {
    touchRef.current = { ...touchRef.current, ...next };
    gameRef.current?.events.emit("touch-input", touchRef.current);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let instance: Phaser.Game | null = null;

    async function initializeGame() {
      // These imports only execute in the browser.
      const [{ default: Phaser }, { default: GameScene }] =
        await Promise.all([
          import("phaser"),
          import("@/game/GameScene"),
        ]);

      if (cancelled || !containerRef.current) return;

      instance = new Phaser.Game({
        type: Phaser.AUTO,
        parent: containerRef.current,
        width: 1000,
        height: 540,
        backgroundColor: "#080b20",
        pixelArt: false,
        antialias: true,
        roundPixels: false,
        render: {
          pixelArt: false,
          antialias: true,
          transparent: false,
        },
        physics: {
          default: "arcade",
          arcade: {
            gravity: { x: 0, y: 1100 },
            debug: false,
          },
        },
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH,
          width: 960,
          height: 540,
        },
        scene: [GameScene],
      });

      gameRef.current = instance;
      instance.events.on(
        "scene-state",
        (state: { levelIndex: number; difficulty: Difficulty }) => {
          setLevelIndex(state.levelIndex);
          setDifficulty(state.difficulty);
        },
      );
      setReady(true);
    }

    void initializeGame();

    return () => {
      cancelled = true;
      setReady(false);

      if (instance) {
        instance.destroy(true);
      }

      if (gameRef.current === instance) {
        gameRef.current = null;
      }
    };
  }, []);

  const pressButton = (
    key: "left" | "right" | "jump" | "shoot",
    pressed: boolean,
  ) => {
    updateTouch({ [key]: pressed });
  };

  const controlButton = (
    label: string,
    key: "left" | "right" | "jump" | "shoot",
    className: string,
  ) => (
    <button
      type="button"
      className={`touch-button ${className}`}
      aria-label={label}
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        pressButton(key, true);
      }}
      onPointerUp={() => pressButton(key, false)}
      onPointerCancel={() => pressButton(key, false)}
      onLostPointerCapture={() => pressButton(key, false)}
      onContextMenu={(event) => event.preventDefault()}
    >
      {key === "left" ? "◀" : key === "right" ? "▶" : key === "shoot" ? "⚡" : "↑"}
    </button>
  );

  return (
    <section ref={shellRef} className="game-shell" aria-label="Cyber Ninja game">
      <div className="game-screen">
        <div ref={containerRef} className="game-canvas" />

        {!ready && (
          <div className="game-loading">
            <span>INITIALIZING CYBER NINJA...</span>
          </div>
        )}

        <div className="touch-controls">
          <div className="movement-controls">
            {controlButton("Move left", "left", "move-button")}
            {controlButton("Move right", "right", "move-button")}
          </div>

          <div className="action-controls">
            {controlButton("Shoot", "shoot", "shoot-button")}
            {controlButton("Jump", "jump", "jump-button")}
          </div>
        </div>
      </div>

      <div className="game-toolbar">
        <div className="toolbar-group" role="group" aria-label="Select level">
          <span className="toolbar-label">SECTOR</span>
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <button
              key={idx}
              type="button"
              className={`toolbar-pill ${levelIndex === idx ? "active" : ""}`}
              onClick={() => selectLevel(idx)}
            >
              0{idx + 1}
            </button>
          ))}
        </div>

        <div className="toolbar-group" role="group" aria-label="Select difficulty">
          <span className="toolbar-label">DIFFICULTY</span>
          {(["easy", "normal", "hard"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              className={`toolbar-pill ${difficulty === mode ? "active" : ""}`}
              onClick={() => selectDifficulty(mode)}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="game-footer">
        <span>WASD / ARROWS · SPACE TO JUMP · J / F TO SHOOT · R TO RESTART</span>
        <div className="footer-actions">
          <button
            type="button"
            className="fullscreen-button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? "✕ EXIT" : "⛶ FULLSCREEN"}
          </button>
          <span className="live-indicator">
            <span className="live-dot" />
            {ready ? "SYSTEM ONLINE" : "LOADING"}
          </span>
        </div>
      </div>
    </section>
  );
}

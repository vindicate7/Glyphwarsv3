import { Entity, Inventory } from './GameEngine';

export interface GameSnapshot {
  version: string;
  timestamp: number;
  playerType: string;
  playerHp: number;
  playerMaxHp: number;
  playerAttack: number;
  playerDefense: number;
  playerPosition: { x: number; y: number };
  inventory: Inventory;
  levelNumber: number;
  characterPoints: number;
  baseStats: {
    hp: number;
    attack: number;
    defense: number;
  };
  upgrades: {
    hp: number;
    attack: number;
    defense: number;
  };
}

const SAVE_KEY = 'glyphquest_save';
const SAVE_VERSION = '1.0';

export function saveGame(snapshot: GameSnapshot): boolean {
  try {
    snapshot.version = SAVE_VERSION;
    snapshot.timestamp = Date.now();
    const serialized = JSON.stringify(snapshot);
    localStorage.setItem(SAVE_KEY, serialized);
    return true;
  } catch (error) {
    console.error('Failed to save game:', error);
    return false;
  }
}

export function loadGame(): GameSnapshot | null {
  try {
    const serialized = localStorage.getItem(SAVE_KEY);
    if (!serialized) return null;
    
    const snapshot = JSON.parse(serialized) as GameSnapshot;
    
    // Version compatibility check
    if (snapshot.version !== SAVE_VERSION) {
      console.warn('Save file version mismatch');
      return null;
    }
    
    return snapshot;
  } catch (error) {
    console.error('Failed to load game:', error);
    return null;
  }
}

export function deleteSave(): boolean {
  try {
    localStorage.removeItem(SAVE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to delete save:', error);
    return false;
  }
}

export function hasSavedGame(): boolean {
  return localStorage.getItem(SAVE_KEY) !== null;
}

export function getSaveTimestamp(): Date | null {
  const snapshot = loadGame();
  return snapshot ? new Date(snapshot.timestamp) : null;
}

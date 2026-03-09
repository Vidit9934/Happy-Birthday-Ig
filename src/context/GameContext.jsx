import { createContext, useContext, useState } from 'react';

const GameContext = createContext();

const initialState = {
  roomsUnlocked: ['rose-garden'], // first room is always unlocked
  roomsCompleted: [],
  gifts: [],
};

export function GameProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem('princess-quest');
    return saved ? JSON.parse(saved) : initialState;
  });

  const save = (newState) => {
    setState(newState);
    localStorage.setItem('princess-quest', JSON.stringify(newState));
  };

  const completeRoom = (roomId, gift) => {
    const nextRooms = {
      'rose-garden': 'panda-forest',
      'panda-forest': 'jewelry-room',
      'jewelry-room': 'treasure-room',
      'treasure-room': 'video-page',
      'video-page': 'final-gift',
    };
    const newState = {
      ...state,
      roomsCompleted: [...new Set([...state.roomsCompleted, roomId])],
      roomsUnlocked: [...new Set([...state.roomsUnlocked, nextRooms[roomId]].filter(Boolean))],
      gifts: [...state.gifts.filter(g => g.room !== roomId), { room: roomId, ...gift }],
    };
    save(newState);
  };

  const isRoomUnlocked = (roomId) => state.roomsUnlocked.includes(roomId);
  const isRoomCompleted = (roomId) => state.roomsCompleted.includes(roomId);

  const resetGame = () => {
    localStorage.removeItem('princess-quest');
    setState(initialState);
  };

  return (
    <GameContext.Provider value={{ ...state, completeRoom, isRoomUnlocked, isRoomCompleted, resetGame }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);

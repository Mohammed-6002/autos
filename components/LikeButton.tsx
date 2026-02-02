'use client';

import { useState } from 'react';

export function LikeButton() {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="flex items-center gap-2 mt-4">
      <span className="text-2xl">❤️</span>
      <span className="text-lg font-medium">{likes} likes</span>
      <button
        onClick={handleLike}
        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg
                   transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
      >
        Like
      </button>
    </div>
  );
}

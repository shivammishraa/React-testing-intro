import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-white rounded shadow space-y-4 text-center">
      <h1 className="text-2xl font-bold text-gray-800">Counter App</h1>
      <p className="text-lg">Count: {count}</p>
      <div className="flex justify-center gap-4">
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
        <button
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}

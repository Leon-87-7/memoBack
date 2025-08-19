import { useState, useMemo } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [isDark, setIsDark] = useState(false);

  const num = count;

  function slowFunction(count) {
    console.log('Calling slow function');
    for (let i = 0; i < 2000000000; i++) {}
    return count * 2;
  }

  const themeStyles = {
    backgroundColor: isDark ? 'black' : 'white',
    color: isDark ? 'white' : 'black',
  };

  const doubleNumber = useMemo(() => {
    if (!num) return 0;
    return slowFunction(count);
  }, [count]);
  return (
    <div>
      <input
        type="number"
        value={num}
        onChange={(e) => setCount(parseInt(e.target.value) || 0)}
      />
      <button
        onClick={() => {
          setIsDark(!isDark);
        }}
      >
        toggle theme
      </button>
      <br />
      <div style={themeStyles}>{doubleNumber}</div>
    </div>
  );
}

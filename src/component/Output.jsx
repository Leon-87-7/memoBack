import { memo } from 'react';

function Output() {
  return (
    <div>
      <div style={themeStyles}>{doubleNumber}</div>
    </div>
  );
}

export default memo(Output);

import { IconBackspace } from './Icons'

const DIGIT_ROWS = [
  [['1', ''],     ['2', 'ABC'],  ['3', 'DEF']],
  [['4', 'GHI'],  ['5', 'JKL'],  ['6', 'MNO']],
  [['7', 'PQRS'], ['8', 'TUV'],  ['9', 'WXYZ']],
]

export default function NumericKeyboard({ onKey, onBackspace }) {
  return (
    <div className="ios-keyboard">
      {DIGIT_ROWS.map((row, ri) => (
        <div key={ri} className="ios-key-row">
          {row.map(([num, sub]) => (
            <button key={num} className="ios-key" onClick={() => onKey(num)}>
              <span className="ios-key-num">{num}</span>
              {sub && <span className="ios-key-sub">{sub}</span>}
            </button>
          ))}
        </div>
      ))}

      {/* Bottom row: empty | 0 | backspace */}
      <div className="ios-key-row">
        <div className="ios-key dark" />
        <button className="ios-key" onClick={() => onKey('0')}>
          <span className="ios-key-num">0</span>
        </button>
        <button className="ios-key dark" onClick={onBackspace}>
          <IconBackspace size={22} color="#000" />
        </button>
      </div>

      {/* Home indicator */}
      <div className="ios-home-indicator">
        <div className="ios-home-pill" />
      </div>
    </div>
  )
}

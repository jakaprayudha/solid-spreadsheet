import Cell from "./Cell"
import Header from "./Header"

const COLS = 10
const ROWS = 20

export default function Spreadsheet() {
  return (
    <table class="sheet">
      <thead>
        <Header cols={COLS} />
      </thead>
      <tbody>
        {Array.from({ length: ROWS }).map((_, r) => (
          <tr>
            <th>{r + 1}</th>
            {Array.from({ length: COLS }).map((_, c) => {
              const id = String.fromCharCode(65 + c) + (r + 1)
              return <Cell id={id} />
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
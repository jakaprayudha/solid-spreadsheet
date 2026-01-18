import { createSignal, createMemo } from "solid-js"
import { sheet, updateCell } from "../store/sheetStore"
import { evaluateFormula } from "../utils/formula"

export default function Cell(props) {
  const [editing, setEditing] = createSignal(false)
  const [input, setInput] = createSignal(sheet.cells[props.id])

  // HITUNG VALUE
  const value = createMemo(() =>
    evaluateFormula(sheet.cells[props.id], sheet.cells)
  )

  const save = () => {
    updateCell(props.id, input())
    setEditing(false)
  }

  return (
    <td ondblclick={() => setEditing(true)}>
      {editing() ? (
        <input
          value={input()}
          onInput={(e) => setInput(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === "Enter" && save()}
          autofocus
        />
      ) : (
        value()
      )}
    </td>
  )
}
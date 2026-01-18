import { createStore } from "solid-js/store"

const COLS = 10
const ROWS = 20

const createGrid = () => {
  const grid = {}
  for (let r = 1; r <= ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const key = String.fromCharCode(65 + c) + r
      grid[key] = ""
    }
  }
  return grid
}

export const [sheet, setSheet] = createStore({
  cells: createGrid()
})

export const updateCell = (id, value) => {
  setSheet("cells", id, value)
}
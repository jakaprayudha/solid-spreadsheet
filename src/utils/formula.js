export function evaluateFormula(formula, cells) {
  // bukan formula
  if (!formula.startsWith("=")) return formula

  // hapus "="
  let expr = formula.slice(1)

  // ganti A1, B2, dst → value
  expr = expr.replace(/[A-Z]+\d+/g, (ref) => {
    const value = cells[ref]
    return Number(value) || 0
  })

  try {
    // hitung ekspresi matematika
    return eval(expr)
  } catch {
    return "ERROR"
  }
}
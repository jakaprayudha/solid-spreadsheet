export default function Header({ cols }) {
  return (
    <tr>
      <th></th>
      {Array.from({ length: cols }).map((_, i) => (
        <th>{String.fromCharCode(65 + i)}</th>
      ))}
    </tr>
  )
}
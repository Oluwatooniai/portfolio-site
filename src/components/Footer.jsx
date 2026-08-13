export default function Footer({ founder }) {
  return (
    <footer className="footer">
      <p>{founder.name}, {new Date().getFullYear()}</p>
    </footer>
  )
}

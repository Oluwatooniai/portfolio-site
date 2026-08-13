import { useEffect, useState } from 'react'

export default function Footer({ founder }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Africa/Lagos',
        }).format(new Date())
      )
    }
    update()
    const id = setInterval(update, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="footer">
      <p>{founder.name}, {new Date().getFullYear()}</p>
      <p className="footer-meta">Lagos, Nigeria{time ? ` · ${time} WAT` : ''}</p>
    </footer>
  )
}

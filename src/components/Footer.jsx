export default function Footer() {
    const year = new Date().getFullYear()
  return (
    <footer>
        <p>
            &copy; N.M. {year}
        </p>
    </footer>
  )
}

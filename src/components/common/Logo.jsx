
import { Link } from 'react-router-dom'

const Logo = ({ light = false }) => {
  return (
    <Link
      to="/"
      className={`inline-flex flex-col no-underline ${
        light ? 'text-white' : 'text-[#242522]'
      }`}
    >
      <span className="font-serif text-2xl font-semibold tracking-[0.12em]">
        ESTATEHUB
      </span>

      <span className="mt-0.5 text-[9px] uppercase tracking-[0.28em] opacity-70">
        Find your place. Feel at home.
      </span>
    </Link>
  )
}

export default Logo

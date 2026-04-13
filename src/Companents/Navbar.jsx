import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <div>
        <div className='box'>
            <Link to="/">Logo</Link>
            <ul className='list'>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/products">Produts</Link></li>
                <li><Link to="/service">Service</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
        </div>
    </div>
  )
}

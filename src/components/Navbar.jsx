
import { NavLink } from 'react-router-dom'

function Navbar() {
  const menus = [
    { name: 'Dashboard', path: '/' },
    { name: 'Explore', path: '/explore' },
    { name: 'Manage', path: '/manage' },
    { name: 'About', path: '/about' },
  ]

  return (
    <nav className="bg-white border-b border-slate-200 px-8 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold text-blue-600">
          S(T)UER
        </h1>

        <div className="flex gap-6">
          {menus.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.path === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-500 hover:text-blue-600'
              }
            >
              {menu.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

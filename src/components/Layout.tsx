import { NavLink, Outlet } from 'react-router-dom'

// rafce - React Arrow Function Component Export
const Layout = () => {
  return (
    <div>
        <NavLink to='/' className='btn btn-info'>Tasks</NavLink>
        <NavLink to='/users' className='btn btn-info'>Users</NavLink>
        <NavLink to='/photos' className='btn btn-info'>Photos</NavLink>
        <main>
            <Outlet />
        </main>
    </div>
  )
}

export default Layout
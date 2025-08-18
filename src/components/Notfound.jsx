import React from 'react'
import { Link } from 'react-router-dom'

const Notfound = () => {
  return (
    <div>
        <h1 className='text-danger'>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry,the page you're looking for doesn't exist</p>
        <Link to="/" className='btn btn-secondary mx-2' >Go Back Home</Link>
        
    </div>
  )
}

export default Notfound
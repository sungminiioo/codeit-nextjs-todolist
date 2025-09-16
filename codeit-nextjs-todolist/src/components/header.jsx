import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <div>
        {/* <span>Header</span> */}
        <nav>
            <Link href = "todolist" className='m-30' >todolist</Link>
            <Link href = "newTodo" >newTodo</Link>
        </nav>
    </div>
  )
}

export default Header
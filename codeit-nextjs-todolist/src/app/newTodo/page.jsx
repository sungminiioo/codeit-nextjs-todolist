"use client";

import {useRouter} from 'next/navigation'
import React from 'react'

const newTodoPage = () => {
  const router = useRouter()
  
  const handleClick = () => {
    router.push('/todos')
  }



  return (
    <div>
      <form>
        <button type="button" onclick={handleClick}>
          submit
        </button>
      </form>
    </div>
    
  )
}

export default newTodoPage;
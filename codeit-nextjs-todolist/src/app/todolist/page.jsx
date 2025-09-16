"use client"

import React from 'react'
import {useEffect, useState} from "react";

const todolistpage = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
      const tododata = async () => {
        const response = await fetch("http://localhost:4000/todos");
        const data = await response.json();
      
        setTodos(data);
      };
      tododata();
  }, []);


  const isComplete = async (todo) => {
    try {

    } catch (error) {
      console.log("error", error);
    }
  }

  const isDelete = async (todo) => {
    try {

    } catch (error) {
      console.log("error", error);
    }
}



  return (
    <div>
      <button className='bg-blue-600 text-white px-4 py-2 rounded m-4'>완료</button>
      <button className='bg-blue-600 text-white px-4 py-2 rounded mb-2'>삭제</button>
    </div>
  )
}

export default todolistpage;
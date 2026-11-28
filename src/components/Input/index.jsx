import { useState } from 'react'
import styles from '../Input/Input.module.scss'

const Input = ({value,setValue,addTask}) => {
  return (
    <>
        <input  value={value} onChange={(e)=>setValue(e.target.value)} onKeyDown={(e)=>{if(e.key==="Enter"){addTask()}}}  type="text" placeholder='Enter yor task...'  className={styles.input}/> </>
  )
}

export default Input
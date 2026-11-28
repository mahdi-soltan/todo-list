import React from 'react' 
import styles from '../Button/Button.module.scss'

const Button = ({textBtn,className,onClick}) => {
  return (
    <button className={`${styles.btn} ${className}`} onClick={onClick}>{textBtn}</button>
  )
}

export default Button
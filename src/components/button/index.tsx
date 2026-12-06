
import React from 'react';
import './button.scss';

type Props = {
  type?: 'primary',
  children?: React.ReactNode,
  [key: string]: unknown
}

export default function Button({
  type = 'primary', 
  children = 'Button',
  ...props
} : Props) {
  return (
    <button {...props} className={`button ${type}`}>
      {children}
    </button>
  )
}
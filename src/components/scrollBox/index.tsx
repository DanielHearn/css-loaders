
import React from 'react';
import './scrollBox.scss';

type Props = {
  children: React.ReactNode,
  x?: boolean,
  y?: boolean
}

export default function ScrollBox({
  children,
  x = false,
  y = false
} : Props) {
  return (
    <div className={`scroll_box ${x === true ? 'scroll-x' : ''} ${y === true ? 'scroll-y' : ''}`} >
      <div className='scroll_box_content'>{children}</div>
    </div>
  )
}

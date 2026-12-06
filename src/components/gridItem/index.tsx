
import React from 'react';
import './gridItem.scss';

type ItemProps = {
  children: React.ReactNode,
  active?: boolean,
  [key: string]: unknown
}

type TitleProps = {
  children: React.ReactNode
}

export default function GridItem({
  children,
  active = false,
  ...props
} : ItemProps) {
  return (
    <div {...props} className={`grid_item ${active ? 'active' : ''}`}>
      {children}
    </div>
  )
}

export function GridItemTitle({children, ...props} : TitleProps) {
  return (
    <div {...props} className="grid_item_title">
      {children}
    </div>
  )
} 
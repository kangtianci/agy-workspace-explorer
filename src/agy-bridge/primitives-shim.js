/**
 * 轻量化基础交互原语垫片（提供带统一 `.dwe-button` 样式类名的 `Button` 组件）。
 */

import { createElement } from 'react';

export function Button({ children, type = 'button', className, ...props }) {
  return createElement(
    'button',
    {
      type,
      className: ['dwe-button', className].filter(Boolean).join(' '),
      ...props,
    },
    children,
  );
}

export const primitives = Object.freeze({ Button });

/**
 * esbuild `inject` 全局垫片：将 `react`、`react-dom` 及基础 UI `primitives` 暴露给复用自上游的模块。
 */

import * as React from 'react';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';
import { primitives as shimPrimitives } from './primitives-shim.js';

export const react = React;
export const reactDom = ReactDOM;
export const reactDomClient = ReactDOMClient;
export const primitives = shimPrimitives;

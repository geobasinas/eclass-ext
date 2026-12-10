import { render } from 'preact';
import { App } from './App';
import '@/styles/radix-gray.css';
import '@/styles/base.css';
import '@/styles/controls.css';
import '@/styles/cards.css';

render(<App />, document.getElementById('app')!);

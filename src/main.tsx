import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'offbeat';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="offbeat">
    <h1 className="sr-only">Offbeat</h1>
    <Room />
  </main>,
);

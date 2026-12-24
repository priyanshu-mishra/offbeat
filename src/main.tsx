import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'offbeat';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="offbeat">
    <h1 className="sr-only">Offbeat: A pocket drum machine for finding a groove.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/offbeat">Code</a></nav>
    <Room />
  </main>,
);

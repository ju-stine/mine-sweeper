"use client";
import Minesweeper from './Minesweeper/minesweeper';

const HomePage = () => (
    <div>
        <header className="header">
            <h1 className="title">Egg Mayo Pot</h1>
            <p className="description">my page to be myself</p>
        </header>
        <button className="button" onClick={() => window.location.href = '/about'}>
            Sweep Me!
        </button>
        <Minesweeper />
    </div>
);

export default HomePage;
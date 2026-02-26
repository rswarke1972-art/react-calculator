📟 Digital Web Calculator
CASIO fx-991CW Inspired (React Edition)

A fully functional scientific calculator built entirely with React + Vite, inspired by the CASIO fx-991CW series.

This project replicates advanced calculator behavior including cursor control, function memory, complex numbers, fractions, formatting modes, catalog system, and even a built-in game.

🚀 Live Demo

(Add your GitHub Pages link here after deployment)

https://your-username.github.io/react-calculator
🧠 Features
🔢 Core Calculator Engine

Full expression parser

Cursor-based editing

Insert mode (INS)

Automatic bracket balancing

Implicit multiplication detection

➗ Fraction System

Normal fraction

Mixed fraction

Vertical fraction rendering

Fraction evaluation engine

🧮 Advanced Math

Custom logarithm (any base)

Custom root (ⁿ√x)

Power & reciprocal

Degree → Radian conversion

DMS (Degree, Minute, Second) input & output

Prime factorization

Engineering notation

Sexagesimal conversion

📐 Trigonometry

sin, cos, tan

inverse trig

Degree mode handling

Hyperbolic functions

🔣 Complex Numbers

Full complex arithmetic

a + ib format

Power handling for i

🧠 Memory & Functions

Variable memory (A, B, C, D, E, F, x, y, z)

Recall / Edit mode

Function definition:

f(x)

g(x)

Function evaluation with custom x input

ANS memory

📚 Catalog System

Function Analysis

Probability

Numeric Calculation

Angle / Coordinate / Sexagesimal

Trigonometric & Hyperbolic

Engineering symbols

Scientific constants

Unit conversions

Other utilities

⚙️ Settings Layout

Calc Settings

System Settings

Reset Options

Nested menu navigation

Arrow-based selection

AC to exit

🎮 Built-in Game

Tic Tac Toe

2x2 / 3x3 / 4x4 boards

Cursor movement

Limited marking mode

Size selection via Tools

🎨 Customization

30 color themes

Key shape selection:

Rectangular (default)

Circle

Triangle

Star

Theme applied dynamically

📷 QR Generator

Generate QR code of:

Expression = Result
📩 Contact Screen

Contact message screen

AC to exit

🏗 Tech Stack

React (Functional Components + Hooks)

Vite

JavaScript (Custom evaluation logic)

CSS (Dynamic theming)

Git & GitHub Pages

📁 Project Structure
react-calculator/
│
├── src/
│   ├── App.jsx
│   ├── Button.jsx
│   ├── Display.jsx
│   ├── buttons.js
│   └── index.css
│
├── public/
├── package.json
├── vite.config.js
└── index.html
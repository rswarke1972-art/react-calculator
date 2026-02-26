import { useState } from "react";
import "./index.css";

function App() {

  const [isOn, setIsOn] = useState(false);
  const [shift, setShift] = useState(false);
  const [displayExpression, setDisplayExpression] = useState("");
const [internalExpression, setInternalExpression] = useState("");
  const [result, setResult] = useState("");
  const [logMode, setLogMode] = useState(false);
const [logStage, setLogStage] = useState(0); // 1 = base, 2 = value
const [logBase, setLogBase] = useState("");
const [logValue, setLogValue] = useState("");
const [rootMode, setRootMode] = useState(false);
const [rootStage, setRootStage] = useState(0); // 1 degree, 2 value
const [rootDegree, setRootDegree] = useState("");
const [rootValue, setRootValue] = useState("");
const [fracMode, setFracMode] = useState(false);
const [fracType, setFracType] = useState("normal"); // normal or mixed
const [fracStage, setFracStage] = useState(1);
const [fracPrefix, setFracPrefix] = useState("");
const [fracWhole, setFracWhole] = useState("");
const [fracNum, setFracNum] = useState("");
const [fracDen, setFracDen] = useState("");
const [insertMode, setInsertMode] = useState(false);
const [cursorPos, setCursorPos] = useState(0);
const [ansValue, setAnsValue] = useState("0");
const [formatMenu, setFormatMenu] = useState(false);
const [formatSelection, setFormatSelection] = useState(0);
const [xValue, setXValue] = useState("0");
const [dmsStage, setDmsStage] = useState(0);
// 0=degree, 1=minute, 2=second

const formatOptions = [
  "Standard",
  "Decimal",
  "Prime Factor",
  "ENG",
  "Sexagesimal"
];

const [formatMode, setFormatMode] = useState("Standard");
const [complexMode, setComplexMode] = useState(false);
const [history, setHistory] = useState([]);
const [historyIndex, setHistoryIndex] = useState(-1);
const [variables, setVariables] = useState({
  A: "0",
  B: "0",
  C: "0",
  D: "0",
  E: "0",
  F: "0",
  x: "0",
  y: "0",
  z: "0"
});
const [varMenu, setVarMenu] = useState(false);
const [varSelection, setVarSelection] = useState(0);

const varList = ["A","B","C","D","E","F","x","y","z"];
const [varSubMenu, setVarSubMenu] = useState(false);
const [varSubSelection, setVarSubSelection] = useState(0);
const varSubOptions = ["Recall","Edit"];

const [editingVar, setEditingVar] = useState(null);
const [editBuffer, setEditBuffer] = useState("");
const [funcMenu, setFuncMenu] = useState(false);
const [funcSelection, setFuncSelection] = useState(0);

const funcOptions = [
  "f(x)",
  "g(x)",
  "Define f(x)",
  "Define g(x)"
];

const [functions, setFunctions] = useState({
  f: "",
  g: ""
});

const [funcEvalMode, setFuncEvalMode] = useState(null); 
// null | "f" | "g"

const [funcEvalX, setFuncEvalX] = useState("");

const [catalogMenu, setCatalogMenu] = useState(false);
const [catalogLevel, setCatalogLevel] = useState(0);
const [catalogSelection, setCatalogSelection] = useState(0);
const [catalogPath, setCatalogPath] = useState([]);

const catalogData = {
  "Func Analysis": [
    { label: "d/dx", insert: "DERIV(" },
    { label: "Integration", insert: "∫(" },
    { label: "Summation", insert: "Σ(" },
    { label: "Log (custom)", insert: "log(base= , )" },
    { label: "log10", insert: "log10(" },
    { label: "ln", insert: "ln(" }
  ],

  "Probability": [
    { label: "%", insert: "/100" },
    { label: "Factorial", insert: "!" },
    { label: "Permutation", insert: "P(" },
    { label: "Combination", insert: "C(" },
    { label: "Random", insert: "rand()" },
    { label: "RandInt", insert: "randInt(" }
  ],

  "Numeric Calc": [
    { label: "abs", insert: "abs(" },
    { label: "round", insert: "round(" }
  ],

  "Angle/Coord/Sexa": [
    { label: "Degrees", insert: "deg(" },
    { label: "Radians", insert: "rad(" },
    { label: "Rect→Polar", insert: "rectToPolar(" },
    { label: "Polar→Rect", insert: "polarToRect(" },
    { label: "DMS", insert: "°" }
  ],

  "Hyperbolic/Trig": [
    { label: "sinh", insert: "sinh(" },
    { label: "cosh", insert: "cosh(" },
    { label: "tanh", insert: "tanh(" },
    { label: "sin", insert: "sin(" },
    { label: "cos", insert: "cos(" },
    { label: "tan", insert: "tan(" }
  ],

  "Engineer Symbol": [
    { label: "m (milli)", insert: "*1e-3" },
    { label: "µ (micro)", insert: "*1e-6" },
    { label: "n (nano)", insert: "*1e-9" },
    { label: "k (kilo)", insert: "*1e3" },
    { label: "M (mega)", insert: "*1e6" },
    { label: "G (giga)", insert: "*1e9" }
  ],

  "Sci Constants": [
    { label: "c (speed of light)", insert: "299792458" },
    { label: "G (grav constant)", insert: "6.674e-11" },
    { label: "h (Planck)", insert: "6.626e-34" }
  ],

  "Unit Conversion": [
    { label: "m→cm", insert: "*100" },
    { label: "kg→g", insert: "*1000" },
    { label: "°C→K", insert: "+273.15" }
  ],

  "Other": [
    { label: "ANS", insert: "ANS" },
    { label: "π", insert: "π" },
    { label: "e", insert: "e" },
    { label: "√", insert: "√(" },
    { label: "x²", insert: "^2" },
    { label: "^", insert: "^(" },
    { label: "(", insert: "(" },
    { label: ")", insert: ")" }
  ]
};

const [settingsMenu, setSettingsMenu] = useState(false);
const [settingsLevel, setSettingsLevel] = useState(0);
const [settingsSelection, setSettingsSelection] = useState(0);
const [settingsPath, setSettingsPath] = useState([]);
const settingsTree = {
  "Calc Settings": {
    "Input/Output": [
      "MathI/MathO",
      "MathI/DecimalO",
      "LineI/LineO",
      "LineI/DecimalO"
    ],
    "Angle Unit": [
      "Degree",
      "Radian",
      "Gradian"
    ],
    "Number Format": [
      "Fix",
      "Sci",
      "Norm"
    ],
    "Engineer Symbol": ["On","Off"],
    "Fraction Result": ["Mixed","Improper"],
    "Complex Result": ["a+ib","r∠θ"],
    "Decimal Mark": ["Dot","Comma"],
    "Digit Separator": ["On","Off"]
  },

  "System Settings": {
    "Contrast": ["Adjust"],
    "Multiline Font": ["Normal","Small"],
    "QR Code": ["Version 3","Version 11"]
  },

  "Reset": {
    "Settings & Data": ["On","Off"],
    "Variable Memory": ["On","Off"],
    "Initialize All": ["On","Off"]
  }
};

const [gameMode, setGameMode] = useState(false);
const [gameScreen, setGameScreen] = useState("intro"); 
// intro | playing | sizeMenu

const [boardSize, setBoardSize] = useState(3);
const [gameSelection, setGameSelection] = useState(0);

const [board, setBoard] = useState([]);
const [cursorRow, setCursorRow] = useState(0);
const [cursorCol, setCursorCol] = useState(0);

const [currentPlayer, setCurrentPlayer] = useState("O");

const [limitedMode, setLimitedMode] = useState(false);
const [moveHistory, setMoveHistory] = useState([]);

const [customizeMenu, setCustomizeMenu] = useState(false);
const [customizeLevel, setCustomizeLevel] = useState(0); 
// 0 = main, 1 = colors, 2 = shapes

const [customizeSelection, setCustomizeSelection] = useState(0);

const [themeColor, setThemeColor] = useState("#2e2e2e");
const [keyShape, setKeyShape] = useState("rect");

const colorOptions = [
  "#1abc9c","#16a085","#2ecc71","#27ae60","#3498db",
  "#2980b9","#9b59b6","#8e44ad","#34495e","#2c3e50",

  "#f1c40f","#f39c12","#e67e22","#d35400","#e74c3c",
  "#c0392b","#ecf0f1","#bdc3c7","#95a5a6","#7f8c8d",

  "#ff6b6b","#ff9f43","#48dbfb","#1dd1a1","#f368e0",
  "#00d2d3","#54a0ff","#5f27cd","#222f3e","#576574"
];

const [contactScreen, setContactScreen] = useState(false);

 function turnOn(){
  setCursorPos(0);

  if(isOn) return;

  setIsOn(true);
  setDisplayExpression("");
  setInternalExpression("");
  setResult("");

}

function turnOff(){

  setIsOn(false);
  setShift(false);
  setDisplayExpression("");
  setInternalExpression("");
  setResult("");

}

function acPressed(){

  if(!isOn) return;

  if(shift){
    turnOff();
  }
  else{

  if(editingVar === "f" || editingVar === "g"){
    setEditBuffer("");
    setDisplayExpression(editingVar + "(x)=");
    setInternalExpression("");
    setCursorPos(0);
    return;
  }

  setDisplayExpression("");
  setInternalExpression("");
  setResult("");
}

if(catalogMenu){

  if(catalogLevel === 1){
    setCatalogLevel(0);
    setCatalogSelection(0);
  } else {
    setCatalogMenu(false);
  }

  return;
}

if(settingsMenu){
  setSettingsMenu(false);
  setSettingsLevel(0);
  setSettingsSelection(0);
  setSettingsPath([]);
  return;
}

if(gameMode){
  setGameMode(false);
  setGameScreen("intro");
  return;
}

if(customizeMenu){
  setCustomizeMenu(false);
  setCustomizeLevel(0);
  setCustomizeSelection(0);
  return;
}

if(contactScreen){
  setContactScreen(false);
  return;
}
}


  // ======================
  // SHIFT
  // ======================
  function toggleShift(){

    if (!isOn) return;

    setShift(prev => !prev);

  }


function startCustomRoot(){

  if(!isOn) return;

  setShift(false); 

  setRootMode(true);
  setRootStage(1);

  setRootDegree("");
  setRootValue("");

  setDisplayExpression(prev =>
    prev + "□√(□)"
  );
}

function startFraction(){

  if(!isOn) return;

  const type = shift ? "mixed" : "normal";

  setShift(false);

  setFracMode(true);
  setFracType(type);
  setFracStage(1);

  setFracWhole("");
  setFracNum("");
  setFracDen("");

  if(type==="normal")
    setDisplayExpression(prev => prev + "□/□");

  else
    setDisplayExpression(prev => prev + "□ □/□");

}

function startCustomLog(){

  if(!isOn) return;

  // implicit multiplication check
  const last = displayExpression.slice(-1);

  if(/[0-9πe)]/.test(last)){
    setInternalExpression(prev => prev + "*");
  }

  setLogMode(true);
  setLogStage(1);
  setLogBase("");
  setLogValue("");

  // ✅ append instead of replace
  setDisplayExpression(prev =>
    prev + "log(base= , )"
  );

}

function convertToInternal(expr){

  return expr
    .replaceAll("π","Math.PI")
    .replaceAll("e","Math.E")
    .replaceAll("sin(","Math.sin(")
    .replaceAll("cos(","Math.cos(")
    .replaceAll("tan(","Math.tan(")
    .replaceAll("log10(","Math.log10(")
    .replaceAll("ln(","Math.log(")
    .replaceAll("√(","Math.sqrt(");

}

function appendInternal(value){

  setInternalExpression(prev => {

    if(prev === "") return value;

    const lastChar = prev.slice(-1);

    const lastIsDigit = /[0-9.]$/.test(prev);
    const lastIsClose = lastChar === ")";
    const lastIsConst =
      prev.endsWith("Math.PI") ||
      prev.endsWith("Math.E");

    const newIsDigit = /^[0-9.]$/.test(value);
    const newIsOpen = value === "(";
    const newIsFunc = value.startsWith("Math");

    // implicit multiplication cases ONLY
    if(
      (lastIsDigit && newIsOpen) ||
      (lastIsDigit && newIsFunc) ||
      (lastIsClose && newIsDigit) ||
      (lastIsClose && newIsOpen) ||
      (lastIsClose && newIsFunc) ||
      (lastIsConst && newIsDigit) ||
      (lastIsConst && newIsOpen)
    ){
      return prev + "*" + value;
    }

    return prev + value;

  });

}

function backspace(){

  if(!isOn) return;

  const displayTokens = [
    "sin(",
    "cos(",
    "tan(",
    "sin⁻¹(",
    "cos⁻¹(",
    "tan⁻¹(",
    "log10(",
    "ln(",
    "√(",
    "π",
    "e",
    "×",
    "÷",
    "^(",
    "^2",
    "^(-1)"
  ];

  const internalTokens = [
    "Math.sin(",
    "Math.cos(",
    "Math.tan(",
    "Math.asin(",
    "Math.acos(",
    "Math.atan(",
    "Math.log10(",
    "Math.log(",
    "Math.sqrt(",
    "Math.PI",
    "Math.E",
    "**",
    "*",
    "/",
    "+",
    "-"
  ];


  // DISPLAY remove token
  setDisplayExpression(prev => {

    for(let token of displayTokens){

      if(prev.endsWith(token))
        return prev.slice(0, -token.length);

    }

    return prev.slice(0, -1);

  });


  // INTERNAL remove token
  setInternalExpression(prev => {

    for(let token of internalTokens){

      if(prev.endsWith(token))
        return prev.slice(0, -token.length);

    }

    return prev.slice(0, -1);

  });

}

function toggleInsert(){

  if(!isOn) return;

  setInsertMode(prev => !prev);

}

function renderDisplay(){

  if(!fracMode)
    return displayExpression;

  if(fracType==="normal"){

    return (
      <span className="vertical-frac">
        <span className="top">
          {fracNum || <span className="box">□</span>}
        </span>

        <span className="bottom">
          {fracDen || <span className="box">□</span>}
        </span>
      </span>
    );

  }

  else{

    return (
      <>
        {fracWhole || "□"}

        <span className="vertical-frac">

          <span className="top">
            {fracNum || <span className="box">□</span>}
          </span>

          <span className="bottom">
            {fracDen || <span className="box">□</span>}
          </span>

        </span>
      </>
    );

  }

}

function moveCursorLeft(){

  if(!isOn) return;

  setCursorPos(pos =>
    Math.max(0, pos - 1)
  );

}

function moveCursorRight(){

  if(!isOn) return;

  setCursorPos(pos =>
    Math.min(displayExpression.length, pos + 1)
  );

}

function handleRightArrow(){

  if(!isOn) return;

  // FRACTION navigation
  if(fracMode){

    if(fracType==="mixed"){
      setFracStage(2);
    }

    return;
  }

  // LOG navigation
  if(logMode){

    setLogStage(2);
    return;
  }

  // ROOT navigation
  if(rootMode){

    setRootStage(2);
    return;
  }

  // NORMAL cursor movement
  moveCursorRight();

}

function applyFormat(mode){

  if(ansValue==="") return;

  const value = Number(ansValue);

  if(mode==="Standard")
    setResult(value.toString());

  else if(mode==="Decimal")
    setResult(value.toFixed(10));

  else if(mode==="ENG")
    setResult(toENG(value));

  else if(mode==="Sexagesimal")
    setResult(toSexagesimal(value));

  else if(mode==="Prime Factor"){

    let n = Math.floor(Math.abs(value));
    let factors=[];
    let d=2;

    while(n>1){
      while(n%d===0){
        factors.push(d);
        n/=d;
      }
      d++;
    }

    setResult(factors.join(" × "));
  }

}

function toENG(value){

  if(value === 0) return "0";

  const exp = Math.floor(Math.log10(Math.abs(value))/3)*3;

  const mantissa = value / Math.pow(10, exp);

  return mantissa.toFixed(6) + "×10^" + exp;

}

function toSexagesimal(value){

  const deg = Math.floor(value);

  const minFloat = (value - deg) * 60;
  const min = Math.floor(minFloat);

  const sec = ((minFloat - min) * 60).toFixed(2);

  return `${deg}° ${min}' ${sec}"`;

}

function needsImplicitMultiply(beforeInternal, newInternal){

  if(beforeInternal==="") return false;

  const lastChar = beforeInternal.slice(-1);

  const lastIsDigit = /[0-9.]$/.test(beforeInternal);

  const lastIsClose = lastChar === ")";

  const lastIsConst =
    beforeInternal.endsWith("Math.PI") ||
    beforeInternal.endsWith("Math.E");

  const newIsOpen = newInternal === "(";

  const newIsFunc =
    newInternal.startsWith("Math");

  const newIsConst =
  newInternal === "Math.PI" ||
  newInternal === "Math.E" ||
  newInternal === "+(";

  return (
    lastIsDigit ||
    lastIsClose ||
    lastIsConst
  ) && (
    newIsOpen ||
    newIsFunc ||
    newIsConst ||
    /^[0-9.]$/.test(newInternal)
  );

}

function evaluateComplex(expr){

  try{

    // implicit multiplication fixes
    expr = expr
      .replace(/([0-9])i/g,"$1*i")
      .replace(/i([0-9])/g,"i*$1")
      .replace(/\)\(/g,")*(")

    // convert i powers
    expr = expr.replace(/i\*\*([0-9]+)/g,(match,n)=>{

      n = Number(n)%4

      if(n===0) return "(1)"
      if(n===1) return "(i)"
      if(n===2) return "(-1)"
      if(n===3) return "(-i)"

    })

    class Complex{

      constructor(r,i){
        this.r=r
        this.i=i
      }

      add(b){
        return new Complex(
          this.r+b.r,
          this.i+b.i
        )
      }

      sub(b){
        return new Complex(
          this.r-b.r,
          this.i-b.i
        )
      }

      mul(b){

        if(typeof b==="number")
          b=new Complex(b,0)

        return new Complex(
          this.r*b.r - this.i*b.i,
          this.r*b.i + this.i*b.r
        )

      }

      toString(){

        if(this.i===0)
          return this.r.toString()

        if(this.r===0)
          return this.i+"i"

        return this.r +
          (this.i>=0?"+":"") +
          this.i+"i"

      }

    }

    const i = new Complex(0,1)

    // VERY IMPORTANT: convert numbers before i → Complex
    expr = expr.replace(
      /([0-9]+)/g,
      "new Complex($1,0)"
    )

    const result = eval(expr)

    if(result instanceof Complex)
      return result.toString()

    return result.toString()

  }
  catch{

    return "Error"

  }

}

function historyUp(){

  if(history.length===0) return;

  setHistoryIndex(prev=>{

    const newIndex =
      prev===-1
        ? history.length-1
        : Math.max(0, prev-1);

    const item = history[newIndex];

    setDisplayExpression(item.display);
    setInternalExpression(item.internal);

    setCursorPos(item.display.length);

    return newIndex;

  });

}

function historyDown(){

  if(history.length===0) return;

  setHistoryIndex(prev=>{

    if(prev===-1) return -1;

    const newIndex =
      Math.min(history.length-1, prev+1);

    const item = history[newIndex];

    setDisplayExpression(item.display);
    setInternalExpression(item.internal);

    setCursorPos(item.display.length);

    return newIndex;

  });

}

function getSettingsList(){

  if(settingsLevel===0){
    return Object.keys(settingsTree);
  }

  if(settingsLevel===1){
    return Object.keys(
      settingsTree[settingsPath[0]]
    );
  }

  if(settingsLevel===2){
    return settingsTree
      [settingsPath[0]]
      [settingsPath[1]];
  }

  return [];
}

  // ======================
  // MAIN KEY HANDLER
  // ======================
function handleKey(main, shiftVal=null){

  if(!isOn) return;

  let displayValue =
    shift && shiftVal ? shiftVal : main;


// ======================
// VARIABLE / FUNCTION EDIT MODE
// ======================
if(editingVar){

  // HANDLE EXE FIRST
  if(displayValue === "EXE"){

    try{

      const expr = editBuffer
        .replaceAll("×","*")
        .replaceAll("÷","/");

      if(editingVar === "f" || editingVar === "g"){

        // store function expression
        setFunctions(prev => ({
          ...prev,
          [editingVar]: editBuffer
        }));

        setResult("Stored");

      } else {

        // normal variable
        const value = eval(expr).toString();

        setVariables(prev => ({
          ...prev,
          [editingVar]: value
        }));

        setResult(value);
      }

      // EXIT edit mode
      setEditingVar(null);
      setEditBuffer("");
      setDisplayExpression("");
      setInternalExpression("");
      setCursorPos(0);

    }
    catch{
      setResult("Error");
    }

    return;
  }

  // convert display symbols to internal
  let value = displayValue;

  if(displayValue === "×") value = "*";
  if(displayValue === "÷") value = "/";
  if(displayValue === "―") value = "-";

  const newBuffer =
    editBuffer.slice(0,cursorPos) +
    value +
    editBuffer.slice(cursorPos);

  setEditBuffer(newBuffer);

  setDisplayExpression(
    editingVar + "=" + newBuffer
  );

  setInternalExpression(newBuffer);

  setCursorPos(pos => pos + value.length);

  return;
}
    // BACKSPACE
if(displayValue==="⌫"){

  backspace();
  setShift(false);
  return;

}

if(displayValue === "×10^("){

  setDisplayExpression(prev =>
    prev.slice(0, cursorPos) +
    "×10^(" +
    prev.slice(cursorPos)
  );

  setInternalExpression(prev =>
    prev.slice(0, cursorPos) +
    "*10**(" +
    prev.slice(cursorPos)
  );

  setCursorPos(pos => pos + 5);

  return;
}

// INSERT
if(displayValue==="INS"){

  toggleInsert();
  setShift(false);
  return;

}

    if(logMode){

  // move to value input
  if(main==="→"){
    setLogStage(2);
    return;
  }

  // number input
  if(/[0-9.]/.test(main)){

    if(logStage===1){

      const newBase = logBase + main;
      setLogBase(newBase);

      setDisplayExpression(prev =>
  prev.replace(
    /log\(base=.*?\)/,
    `log(base=${newBase} , ${logValue})`
  )
);

    }
    else{

      const newValue = logValue + main;
      setLogValue(newValue);

      setDisplayExpression(prev =>
  prev.replace(
    /log\(base=.*?\)/,
    `log(base=${logBase} , ${newValue})`
  )
);

    }

    return;   // VERY IMPORTANT
  }

  // finish log with EXE
  if(main==="EXE"){

  let token =
    `(Math.log(${logValue})/Math.log(${logBase}))`;

  let newExpr = internalExpression;

  const last = newExpr.slice(-1);

  if(/[0-9πe)]/.test(last)){
    newExpr += "*" + token;
  }else{
    newExpr += token;
  }

  // update internal expression
  setInternalExpression(newExpr);

  // update display
  setDisplayExpression(prev =>
    prev.replace(
      /log\(base=.*?\)/,
      `log(${logBase},${logValue})`
    )
  );

  // exit log mode
  setLogMode(false);
  setLogStage(0);

  // ✅ evaluate immediately
  try{

    let expr = newExpr;

    // NORMAL trig → convert DEG → RAD
expr = expr.replace(
  /Math\.(sin|cos|tan)\(([^)]+)\)/g,
  "Math.$1(($2)*Math.PI/180)"
);

// INVERSE trig → convert RAD → DEG
expr = expr.replace(
  /Math\.(asin|acos|atan)\(([^)]+)\)/g,
  "(Math.$1($2)*180/Math.PI)"
);

    let open=(expr.match(/\(/g)||[]).length;
    let close=(expr.match(/\)/g)||[]).length;

    while(close<open){
      expr+=")";
      close++;
    }

    if(expr.includes("i")){

  const res = evaluateComplex(expr)

  setResult(res)
  setAnsValue(res)

}else{

  const res = eval(expr)

  const resStr = res.toString()

  setResult(resStr)
  setAnsValue(resStr)

  setHistory(prev => [
  ...prev,
  {
    display: displayExpression,
    internal: internalExpression,
    result: resStr
  }
]);

setHistoryIndex(-1);

}

  }
  catch{
    setResult("Error");
  }

  return;
}

  return;  // block all other keys during log mode
}

// ======================
// FRACTION MODE
// ======================
// ======================
// FRACTION MODE (STABLE FINAL)
// ======================
if(fracMode){

  setShift(false);

  // -------- NAVIGATION --------

  if(main==="↓"){
    if(fracType==="normal")
      setFracStage(s=>Math.min(2,s+1));
    else
      setFracStage(s=>Math.min(3,s+1));
    return;
  }

  if(main==="→" && fracType==="mixed"){
    setFracStage(2);
    return;
  }


  // -------- ALLOWED INPUT --------

  const allowed =
    /[0-9.]/.test(main) ||
    main==="π" ||
    main==="e" ||
    main==="(" ||
    main===")" ||
    main==="sin(" ||
    main==="cos(" ||
    main==="tan(" ||
    main==="log10(" ||
    main==="ln(" ||
    main==="√(";


  if(allowed){

  let newWhole = fracWhole;
  let newNum   = fracNum;
  let newDen   = fracDen;

  if(fracType==="normal"){

    if(fracStage===1){

      newNum += main;
      setFracNum(newNum);

    }else{

      newDen += main;
      setFracDen(newDen);

    }

    setDisplayExpression(
      fracPrefix +
      (newNum || "□") +
      "/" +
      (newDen || "□")
    );

  }

  else{

    if(fracStage===1){

      newWhole += main;
      setFracWhole(newWhole);

    }
    else if(fracStage===2){

      newNum += main;
      setFracNum(newNum);

    }
    else{

      newDen += main;
      setFracDen(newDen);

    }

    setDisplayExpression(
      fracPrefix +
      (newWhole || "□") +
      " " +
      (newNum || "□") +
      "/" +
      (newDen || "□")
    );

  }

  return;
}


  // -------- FINALIZE --------

  if(main==="EXE"){

    let token;

if(fracType==="normal"){

  token =
    `((${convertToInternal(fracNum)})/(${convertToInternal(fracDen)}))`;

}
else{

  token =
    `((${convertToInternal(fracWhole)})+`+
    `((${convertToInternal(fracNum)})/(${convertToInternal(fracDen)})))`;

}


    let newExpr = internalExpression;

    if(/[0-9πe)]$/.test(newExpr))
      newExpr += "*" + token;
    else
      newExpr += token;


    setInternalExpression(newExpr);
    setFracMode(false);


    try{

      let expr = newExpr;

      // NORMAL trig → convert DEG → RAD
expr = expr.replace(
  /Math\.(sin|cos|tan)\(([^)]+)\)/g,
  "Math.$1(($2)*Math.PI/180)"
);

// INVERSE trig → convert RAD → DEG
expr = expr.replace(
  /Math\.(asin|acos|atan)\(([^)]+)\)/g,
  "(Math.$1($2)*180/Math.PI)"
);

      if(expr.includes("i")){

  const res = evaluateComplex(expr)

  setResult(res)
  setAnsValue(res)

}else{

  const res = eval(expr)

  const resStr = res.toString()

  setResult(resStr)
  setAnsValue(resStr)

  setHistory(prev => [
  ...prev,
  {
    display: displayExpression,
    internal: internalExpression,
    result: resStr
  }
]);

setHistoryIndex(-1);

}

    }
    catch{
      setResult("Error");
    }


    return;
  }


  return;
}

  setShift(false);

  // ======================
// CUSTOM ROOT MODE
// ======================
if(rootMode){

  setShift(false);

  // move cursor
  if(main==="→"){
    setRootStage(2);
    return;
  }

  // number input
  if(/[0-9.]/.test(main)){

    if(rootStage===1){

      const newDegree = rootDegree + main;
      setRootDegree(newDegree);

      setDisplayExpression(prev => {

        const beforeRoot =
          prev.replace(/□√\(□\)|\d*√\(\d*\)/, "");

        return beforeRoot +
          `${newDegree}√(${rootValue || ""})`;
      });

    }
    else{

      const newValue = rootValue + main;
      setRootValue(newValue);

      setDisplayExpression(prev => {

        const beforeRoot =
          prev.replace(/□√\(□\)|\d*√\(\d*\)/, "");

        return beforeRoot +
          `${rootDegree || ""}√(${newValue})`;
      });

    }

    return;
  }

  // finalize root
  if(main==="EXE"){

    const token =
      `(Math.pow(${rootValue},1/${rootDegree}))`;

    let newExpr = internalExpression;

    const last = newExpr.slice(-1);

    if(/[0-9πe)]/.test(last))
      newExpr += "*" + token;
    else
      newExpr += token;

    setInternalExpression(newExpr);

    setRootMode(false);
    setRootStage(0);

    // calculate result immediately
    try{

      let expr = newExpr;

      // NORMAL trig → convert DEG → RAD
expr = expr.replace(
  /Math\.(sin|cos|tan)\(([^)]+)\)/g,
  "Math.$1(($2)*Math.PI/180)"
);

// INVERSE trig → convert RAD → DEG
expr = expr.replace(
  /Math\.(asin|acos|atan)\(([^)]+)\)/g,
  "(Math.$1($2)*180/Math.PI)"
);

      if(expr.includes("i")){

  const res = evaluateComplex(expr)

  setResult(res)
  setAnsValue(res)

}else{

  const res = eval(expr)

  const resStr = res.toString()

  setResult(resStr)
  setAnsValue(resStr)

  setHistory(prev => [
  ...prev,
  {
    display: displayExpression,
    internal: internalExpression,
    result: resStr
  }
]);

setHistoryIndex(-1);

}

    }
    catch{
      setResult("Error");
    }

    return;
  }

  return;
}

  // ======================
  // EXECUTE
  // ======================

  // ======================
// FUNCTION EVALUATION MODE
// ======================
if(funcEvalMode){

  if(displayValue === "EXE"){

    try{

      if(funcEvalX.trim() === ""){
        setResult("Error");
        return;
      }

      const xVal = Number(
        funcEvalX
          .replaceAll("×","*")
          .replaceAll("÷","/")
      );

      let expr = functions[funcEvalMode];

      if(!expr || expr.trim() === ""){
        setResult("Error");
        return;
      }

      // Convert display symbols → JS
      expr = expr
        .replaceAll("𝒙", "x")
        .replaceAll("×", "*")
        .replaceAll("÷", "/")
        .replaceAll("―", "-")
        .replaceAll("π", "Math.PI")
        .replaceAll("e", "Math.E")
        .replaceAll("sin(", "Math.sin(")
        .replaceAll("cos(", "Math.cos(")
        .replaceAll("tan(", "Math.tan(")
        .replaceAll("ln(", "Math.log(")
        .replaceAll("log10(", "Math.log10(")
        .replaceAll("√(", "Math.sqrt(");

      // implicit multiplication
      expr = expr
        .replace(/(\d)x/g, "$1*x")
        .replace(/x(\d)/g, "x*$1")
        .replace(/\)\(/g, ")*(")
        .replace(/(\d)\(/g, "$1*(")
        .replace(/\)(\d)/g, ")*$1");

      const fn = new Function("x", "return " + expr);

      const resultValue = fn(xVal);

      if(resultValue === undefined){
        setResult("Error");
        return;
      }

      const resultStr = resultValue.toString();

      setResult(resultStr);
      setAnsValue(resultStr);

      // exit eval mode
      setFuncEvalMode(null);
      setFuncEvalX("");
      setDisplayExpression("");
      setInternalExpression("");
      setCursorPos(0);

      return;

    }
    catch(err){
      console.log("FUNCTION ERROR:", err);
      setResult("Error");
      return;
    }
  }

  // typing x value
  const newX = funcEvalX + displayValue;

  setFuncEvalX(newX);
  setDisplayExpression("x=" + newX);
  setCursorPos(("x=" + newX).length);

  return;
}

  // ======================
// EXECUTE
// ======================

if(displayValue==="EXE" && !funcEvalMode){

  try{

    let expr = internalExpression.trim();

    if(editingVar){

  try{

    let expr = editBuffer.trim();
    setEditBuffer("");

    expr = expr
      .replaceAll("×","*")
      .replaceAll("÷","/");

    const value = eval(expr).toString();

    // store variable
    if(editingVar === "f" || editingVar === "g"){

  setFunctions(prev => ({
    ...prev,
    [editingVar]: editBuffer
  }));

} else {

  setVariables(prev => ({
    ...prev,
    [editingVar]: value
  }));

}

    // show confirmation like CASIO
    setResult(value);

    // exit edit mode
    setEditingVar(null);
    setDisplayExpression("");
    setInternalExpression("");
    setCursorPos(0);

    return;

  }
  catch{

    setResult("Error");
    return;

  }

}

// DMS conversion from displayExpression
if(displayExpression.includes("°")){

  expr = displayExpression.replace(
    /(\d+)°(\d+)′(\d+)″/g,
    (_,d,m,s)=>`(${d}+${m}/60+${s}/3600)`
  );

}
expr = expr
  .replaceAll("×","*")
  .replaceAll("÷","/");

    // convert degrees → radians
    // NORMAL trig → convert DEG → RAD
expr = expr.replace(
  /Math\.(sin|cos|tan)\(([^)]+)\)/g,
  "Math.$1(($2)*Math.PI/180)"
);

// INVERSE trig → convert RAD → DEG
expr = expr.replace(
  /Math\.(asin|acos|atan)\(([^)]+)\)/g,
  "(Math.$1($2)*180/Math.PI)"
);

    // auto close brackets
    let open = (expr.match(/\(/g)||[]).length;
    let close = (expr.match(/\)/g)||[]).length;

    while(close < open){
      expr += ")";
      close++;
    }

    if(expr.includes("i")){

  const res = evaluateComplex(expr)

  setResult(res)
  setAnsValue(res)
  setDmsStage(0);

}else{

  const res = eval(expr)

  const resStr = res.toString()

  setResult(resStr)
  setAnsValue(resStr)

  setHistory(prev => [
  ...prev,
  {
    display: displayExpression,
    internal: internalExpression,
    result: resStr
  }
]);

setHistoryIndex(-1);

}

  }
  catch{
    setResult("Error");
  }

  return;
}

  // ======================
  // INTERNAL VALUE
  // ======================

  let internalValue = displayValue;

  if(varList.includes(displayValue) && !editingVar){

  const value = variables[displayValue];

  setDisplayExpression(prev =>
    prev.slice(0,cursorPos) +
    value +
    prev.slice(cursorPos)
  );

  setInternalExpression(prev =>
    prev.slice(0,cursorPos) +
    value +
    prev.slice(cursorPos)
  );

  setCursorPos(pos => pos + value.length);

  setShift(false);

  return;
}

  // ======================
// DMS INPUT (CASIO STYLE)
// ======================
if(displayValue==="°"){

  let symbol="";
  let internalInsert="";

  if(dmsStage===0){
    symbol="°";
    internalInsert="+";       // degrees base
  }

  else if(dmsStage===1){
    symbol="′";
    internalInsert="/60+(";
  }

  else{
    symbol="″";
    internalInsert="/3600";
  }

  setDisplayExpression(prev =>
    prev.slice(0,cursorPos) +
    symbol +
    prev.slice(cursorPos)
  );

  setInternalExpression(prev =>
    prev.slice(0,cursorPos) +
    internalInsert +
    prev.slice(cursorPos)
  );

  setCursorPos(pos=>pos+1);

  setDmsStage((dmsStage+1)%3);

  setShift(false);

  return;
}

  if(displayValue==="π")
    internalValue="Math.PI";

  if(displayValue==="e")
    internalValue="Math.E";

  if(displayValue==="i"){
  internalValue="i"; // symbolic for now
}

  if(displayValue === "ANS"){

  const ansDisplay = ansValue;
  const ansInternal = ansValue;

  setDisplayExpression(prev =>
    prev.slice(0, cursorPos) +
    ansDisplay +
    prev.slice(cursorPos)
  );
  
  setInternalExpression(prev =>
    prev.slice(0, cursorPos) +
    ansInternal +
    prev.slice(cursorPos)
  );

  setCursorPos(pos => pos + ansDisplay.length);

  setShift(false);

  return;
}

if(displayValue === "𝒙"){

  // If defining function → insert symbolic x
  // ======================
// FUNCTION DEFINE MODE
// ======================
if(editingVar === "f" || editingVar === "g"){

  // AC inside define
  if(displayValue === "AC"){
    setEditBuffer("");
    setDisplayExpression(editingVar + "(x)=");
    setInternalExpression("");
    setCursorPos(0);
    return;
  }

  // Backspace
  if(displayValue === "⌫"){// VARIABLE EDIT MODE typing
    if(cursorPos === 0) return;

    const newBuffer =
      editBuffer.slice(0, cursorPos - 1) +
      editBuffer.slice(cursorPos);

    setEditBuffer(newBuffer);
    setDisplayExpression(editingVar + "(x)=" + newBuffer);
    setInternalExpression(newBuffer);
    setCursorPos(pos => pos - 1);
    return;
  }

  // EXE handled later normally
  if(displayValue === "EXE"){
    // let normal EXE handle it
  }
  else {

    // convert symbols to internal
    let value = displayValue;

    if(displayValue === "×") value = "*";
    if(displayValue === "÷") value = "/";
    if(displayValue === "―") value = "-";

    const newBuffer =
      editBuffer.slice(0, cursorPos) +
      value +
      editBuffer.slice(cursorPos);

    setEditBuffer(newBuffer);
    setDisplayExpression(editingVar + "(x)=" + newBuffer);
    setInternalExpression(newBuffer);
    setCursorPos(pos => pos + value.length);

    return;
  }
}

  // Normal behavior → insert stored value
  const displayVal = "x";
  const internalVal = `(${xValue})`;

  setDisplayExpression(prev =>
    prev.slice(0, cursorPos) +
    displayVal +
    prev.slice(cursorPos)
  );

  setInternalExpression(prev =>
    prev.slice(0, cursorPos) +
    internalVal +
    prev.slice(cursorPos)
  );

  setCursorPos(pos => pos + 1);

  setShift(false);
  return;
}

if(displayValue === "STORE_X"){

  if(result !== ""){
    setXValue(result);
  }

  return;
}

if(displayValue === "QR"){

  if(result === "") return;

  const text = encodeURIComponent(
  displayExpression + " = " + result
);

  const url =
    "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + text;

  window.open(url, "_blank");

  setShift(false);

  return;
}

  // operators
if(displayValue==="×"){

  setDisplayExpression(prev =>
    prev.slice(0, cursorPos) +
    "×" +
    prev.slice(cursorPos)
  );

  setInternalExpression(prev =>
    prev.slice(0, cursorPos) +
    "*" +
    prev.slice(cursorPos)
  );

  setCursorPos(pos => pos + 1);

  return;
}

if(displayValue==="÷" || displayValue==="/"){

  // EXIT fraction mode if active
  if(fracMode){
    setFracMode(false);
  }
setDisplayExpression(prev =>
  prev.slice(0, cursorPos) +
  "÷" +
  prev.slice(cursorPos)
);

setInternalExpression(prev =>
  prev.slice(0, cursorPos) +
  "/" +
  prev.slice(cursorPos)
);

setCursorPos(pos => pos + 1);
  return;

}
if(displayValue==="+"){

  if(fracMode){
    setFracMode(false);
  }

setDisplayExpression(prev =>
  prev.slice(0, cursorPos) +
  "+" +
  prev.slice(cursorPos)
);

setInternalExpression(prev =>
  prev.slice(0, cursorPos) +
  "+" +
  prev.slice(cursorPos)
);

setCursorPos(pos => pos + 1);
  return;

}

if(displayValue==="―"){

  if(fracMode){
    setFracMode(false);
  }

setDisplayExpression(prev =>
  prev.slice(0, cursorPos) +
  "―" +
  prev.slice(cursorPos)
);

setInternalExpression(prev =>
  prev.slice(0, cursorPos) +
  "-" +
  prev.slice(cursorPos)
);

setCursorPos(pos => pos + 1);
  return;

}

  if(displayValue==="^"){

  // prevent power at beginning
  if(displayExpression==="") return;

  setDisplayExpression(prev => prev + "^(");

  setInternalExpression(prev => prev + "**(");

  return;
}

// ======================
// TRIG FUNCTIONS
// ======================

if(displayValue==="sin(")
  internalValue="Math.sin(";

if(displayValue==="cos(")
  internalValue="Math.cos(";

if(displayValue==="tan(")
  internalValue="Math.tan(";

if(displayValue==="asin(")
  internalValue="Math.asin(";

if(displayValue==="acos(")
  internalValue="Math.acos(";

if(displayValue==="atan(")
  internalValue="Math.atan(";

if(displayValue==="log10(")
  internalValue="Math.log10(";

if(displayValue==="ln(")
  internalValue="Math.log(";

// ======================
// SQUARE x²
// ======================
if(displayValue==="^2"){

  if(displayExpression==="") return;

  setDisplayExpression(prev => prev + "^2");

  setInternalExpression(prev => prev + "**2");

  return;
}

// ======================
// RECIPROCAL x⁻¹
// ======================
if(displayValue==="^-1"){

  if(displayExpression==="") return;

  setDisplayExpression(prev => prev + "^(-1)");

  setInternalExpression(prev => prev + "**(-1)");

  return;
}


// ======================
// SQUARE ROOT √(
// ======================
if(displayValue==="√("){

  const last = internalExpression.slice(-1);

  if(/[0-9πe)]/.test(last)){
    setInternalExpression(prev => prev + "*Math.sqrt(");
  }
  else{
    setInternalExpression(prev => prev + "Math.sqrt(");
  }

  setDisplayExpression(prev => prev + "√(");

  return;
}



  // ======================
  // APPEND
  // ======================
setDisplayExpression(prev => {

  const before = prev.slice(0, cursorPos);

  const after = prev.slice(cursorPos);

  const beforeInternal =
    internalExpression.slice(0, cursorPos);

  const multiply =
    needsImplicitMultiply(
      beforeInternal,
      internalValue
    );

  const displayInsert =
    (multiply ? "" : "") + displayValue;

  const internalInsert =
    (multiply ? "*" : "") + internalValue;

  setInternalExpression(
    beforeInternal +
    internalInsert +
    internalExpression.slice(cursorPos)
  );

  setCursorPos(
    cursorPos + displayInsert.length
  );

  return before +
    displayInsert +
    after;

});

}

function initBoard(size){
  const newBoard = Array(size)
    .fill(null)
    .map(()=>Array(size).fill(""));
  
  setBoard(newBoard);
  setCursorRow(0);
  setCursorCol(0);
  setCurrentPlayer("O");
  setMoveHistory([]);
}

  return (

    <div
  className="calculator"
  style={{ background: themeColor }}
>

      <div className="brand">
        DIGITAL WEB CALCULATOR<br/>
        <span>Made By MASTER SAHIL RAJESH WARKE</span>
      </div>

      <div className="solar"></div>


      <div
  className={`display ${isOn ? "on" : "off"}`}
  style={{ opacity: isOn ? 1 : 0.3 }}
>

        <div className="indicators">

          <span
  className="shift-indicator"
  style={{
    visibility:
      isOn && shift ? "visible" : "hidden"
  }}
>
  🆂
</span>

          <span className="mode-io">√◻</span>
          <span className="mode-angle">D</span>
          <span className="mode-fix">
  {insertMode ? "INS" : ""}
</span>
          <span className="mode-eng"></span>
          <span className="mode-complex"></span>

        </div>


        <div className="expression-line">

<span className="display-text">

  {!fracMode && (
  <>
    {editingVar ? (
      <>
        {editingVar}=
        {editBuffer.slice(0, cursorPos)}
        <span
          className="cursor"
          style={{ visibility: isOn ? "visible" : "hidden" }}
        >
          |
        </span>
        {editBuffer.slice(cursorPos)}
      </>
    ) : (
      <>
        {displayExpression.slice(0, cursorPos)}
        <span
          className="cursor"
          style={{ visibility: isOn ? "visible" : "hidden" }}
        >
          |
        </span>
        {displayExpression.slice(cursorPos)}
      </>
    )}
  </>
)}

  {fracMode && renderDisplay()}

</span>

        </div>


        {/* VARIABLE MAIN MENU */}
{varMenu && (
  <div className="format-menu">
    {varList.map((name,index)=>(
      <div key={name}>
        {index===varSelection ? "▶ " : "  "}
        {name}
      </div>
    ))}
  </div>
)}

{/* VARIABLE SUB MENU */}
{varSubMenu && (
  <div className="format-menu">
    {varSubOptions.map((opt,index)=>(
      <div key={opt}>
        {index===varSubSelection ? "▶ " : "  "}
        {opt}
      </div>
    ))}
  </div>
)}

{/* FORMAT MENU */}
{formatMenu && (
  <div className="format-menu">
    {formatOptions.map((opt,index)=>(
      <div key={opt}>
        {index===formatSelection ? "▶ " : "  "}
        {opt}
      </div>
    ))}
  </div>
)}

{/* FUNCTION MENU */}
{funcMenu && (
  <div className="format-menu">
    {funcOptions.map((opt,index)=>(
      <div key={opt}>
        {index===funcSelection ? "▶ " : "  "}
        {opt}
      </div>
    ))}
  </div>
)}

{/* CATALOG MENU */}
{catalogMenu && (
  <div className="format-menu">
    {(catalogLevel === 0
      ? Object.keys(catalogData)
      : catalogData[catalogPath]
    ).map((item,index)=>{

      const label =
        catalogLevel === 0
          ? item
          : item.label;

      return (
        <div key={label}>
          {index === catalogSelection ? "▶ " : "  "}
          {label}
        </div>
      );
    })}
  </div>
)}

{settingsMenu && (
  <div className="format-menu">
    {getSettingsList().map((item,index)=>(
      <div key={item}>
        {index===settingsSelection ? "▶ " : "  "}
        {item}
      </div>
    ))}
  </div>
)}

{gameMode && (
  <div className="format-menu">
    
    {gameScreen === "intro" && (
      <>
        <div>TIC TAC TOE</div>
        <div>Use arrows to move</div>
        <div>OK to mark</div>
        <div>Circle starts first</div>
        <div>SHIFT+PLAY → limited</div>
        <div>TOOLS → board size</div>
      </>
    )}

    {gameScreen === "sizeMenu" && (
      <>
        {["2x2","3x3","4x4"].map((s,i)=>(
  <div key={s}>
    {i===gameSelection ? "▶ " : "  "}
            {s}
          </div>
        ))}
      </>
    )}

    {gameScreen === "playing" && (
      board.map((row,r)=>(
        <div key={r}>
          {row.map((cell,c)=>(
            <span key={c}>
              {cursorRow===r && cursorCol===c ? "[" : " "}
              {cell || "□"}
              {cursorRow===r && cursorCol===c ? "]" : " "}
            </span>
          ))}
        </div>
      ))
    )}

  </div>
)}

{customizeMenu && (
  <div className="format-menu">

    {customizeLevel === 0 && (
      <>
        {["Colors","Shapes"].map((item,index)=>(
          <div key={item}>
            {index===customizeSelection ? "▶ " : "  "}
            {item}
          </div>
        ))}
      </>
    )}

    {customizeLevel === 1 && (
      <div className="color-grid">
        {colorOptions.map((color,index)=>(
          <div key={color}>
            {index===customizeSelection ? "▶ " : "  "}
            <span style={{color:color}}>■</span>
          </div>
        ))}
      </div>
    )}

    {customizeLevel === 2 && (
      <>
        {["rect","circle","triangle","star"].map((shape,index)=>(
          <div key={shape}>
            {index===customizeSelection ? "▶ " : "  "}
            {shape}
          </div>
        ))}
      </>
    )}

  </div>
)}

{contactScreen && (
  <div className="format-menu">
    <div>Email: rswarke1972@gmail.com</div>
    <div>Suggestions and collaborations are welcome</div>
    <div>The things that are not working here will be added in next version</div>
    <div>If you find any bugs or have opinions, feel free to contact</div>
    <div>Digital Web Calculator</div>
    <div>Version 1.0</div>
    <div>----------------------------------------------------------------------------</div>
    <div>AC to exit</div>
  </div>
)}
<div className="result-line">

  <span className="result-text">
    {isOn ? result : ""}
  </span>

</div>

      </div>



      <div className="buttons">


        {/* FUNCTION SECTION */}

        <div className="function-section">

          <button className="key" onClick={turnOn}>
            ON
          </button>

          <button
  className="key"
  onClick={()=>{
    if(!isOn) return;
    setGameMode(true);
    setGameScreen("intro");
  }}
>
  GAME
</button>

          <button
  className="key"
  onClick={()=>{
    if(!isOn) return;
    setCustomizeMenu(true);
    setCustomizeLevel(0);
    setCustomizeSelection(0);
  }}
>
  CUSTOMIZE🎨
</button>

          <button
  className="key"
  onClick={() => {

    if(varMenu){
  setVarSelection(prev =>
    Math.max(0, prev-1)
  );
  return;
}

if(varSubMenu){
  setVarSubSelection(prev =>
    Math.max(0, prev-1)
  );
  return;
}



    if(formatMenu){
      setFormatSelection(prev =>
        Math.max(0, prev-1)
      );
      return;
    }

    if(fracMode || logMode || rootMode){
      return;
    }

    historyUp();

    if(funcMenu){
  setFuncSelection(prev => Math.max(0, prev - 1));
  return;
}   

if(catalogMenu){

  const list =
    catalogLevel === 0
      ? Object.keys(catalogData)
      : catalogData[catalogPath];

  setCatalogSelection(prev =>
    Math.max(0, prev-1)
  );

  return;
}

if(settingsMenu){
  setSettingsSelection(prev =>
    Math.max(0, prev-1)
  );
  return;
}

if(gameMode && gameScreen==="playing"){
  setCursorRow(prev=>Math.max(0,prev-1));
  return;
}

// 🎮 GAME SIZE MENU
if(gameMode && gameScreen === "sizeMenu"){
  setGameSelection(prev =>
    Math.max(0, prev - 1)
  );
  return;
}

// 🎮 GAME BOARD MOVEMENT
if(gameMode && gameScreen === "playing"){
  setCursorRow(r =>
    Math.max(0, r - 1)
  );
  return;
}

if(customizeMenu){
  setCustomizeSelection(prev =>
    Math.max(0, prev-1)
  );
  return;
}
  }}
>
↑
</button>

          <button
  className="key"
  onClick={() => {
    if(!isOn) return;
    setContactScreen(true);
  }}
>
  Contact Us📩
</button>

          <button
  className="key"
  onClick={() => {

    if(formatMenu){
      setFormatSelection(0);
    }

    if(varMenu){
    setVarSelection(prev =>
      Math.max(0, prev - 1)
    );
    return;
  }

  if(varSubMenu){
    setVarSubSelection(prev =>
      Math.max(0, prev - 1)
    );
    return;
  }

  if(formatMenu){
    setFormatSelection(prev =>
      Math.max(0, prev - 1)
    );
    return;
  }

  historyUp();

  }}
>
🢁
</button>


          <button
  className="key"
  onClick={()=>{
    if(!isOn) return;
    setSettingsMenu(true);
    setSettingsLevel(0);
    setSettingsSelection(0);
    setSettingsPath([]);
  }}
>
  SETTINGS
</button>

          <button
  className="key"
  onClick={()=>{
    if(!settingsMenu) return;

    if(settingsLevel===2){
      setSettingsLevel(1);
      setSettingsSelection(0);
      return;
    }

    if(settingsLevel===1){
      setSettingsLevel(0);
      setSettingsPath([]);
      setSettingsSelection(0);
      return;
    }
  }}
>
  ↺
</button>

          <button
  className="key"
  onClick={() => {

    // 🎮 GAME MODE
    if(gameMode){

      if(gameScreen === "playing"){
        setCursorCol(c =>
          Math.max(0, c - 1)
        );
        return;
      }

      return;
    }

    // 🧮 NORMAL MODE
    moveCursorLeft();

  }}
>
  ←
</button>

          <button
  className="key"
  onClick={() => {

    // ======================
// CATALOG OK HANDLER
// ======================
if(catalogMenu){

  // LEVEL 0 → open category
  if(catalogLevel === 0){

    const selectedCategory =
      Object.keys(catalogData)[catalogSelection];

    setCatalogPath(selectedCategory);
    setCatalogLevel(1);
    setCatalogSelection(0);

    return;
  }

  // LEVEL 1 → insert item
  if(catalogLevel === 1){

    const selectedItem =
      catalogData[catalogPath][catalogSelection];

    setCatalogMenu(false);
    setCatalogLevel(0);
    setCatalogSelection(0);

    handleKey(selectedItem.insert);

    return;
  }
}
    if(funcMenu){

  const selected = funcOptions[funcSelection];

  setFuncMenu(false);

if(selected === "f(x)"){
  setFuncEvalMode("f");
  setFuncEvalX("");
  setDisplayExpression("x=");
  setInternalExpression("");
  setCursorPos(2);
  return;
}

if(selected === "g(x)"){
  setFuncEvalMode("g");
  setFuncEvalX("");
  setDisplayExpression("x=");
  setInternalExpression("");
  setCursorPos(2);
  return;
}

  if(selected === "Define f(x)"){
    setEditingVar("f");
    setDisplayExpression("f(x)=");
    setInternalExpression("");
    setCursorPos(0);
  }

  if(selected === "Define g(x)"){
    setEditingVar("g");
    setDisplayExpression("g(x)=");
    setInternalExpression("");
    setCursorPos(0);
  }

  return;
}
    if(varMenu){

  setVarMenu(false);
  setVarSubMenu(true);
  setVarSubSelection(0);

  return;
}

if(varSubMenu){

  const selectedVar = varList[varSelection];
  const action = varSubOptions[varSubSelection];

  setVarSubMenu(false);

  if(action==="Recall"){

  const value = variables[selectedVar];

  setDisplayExpression(prev =>
    prev.slice(0,cursorPos) +
    value +
    prev.slice(cursorPos)
  );

  setInternalExpression(prev =>
    prev.slice(0,cursorPos) +
    value +
    prev.slice(cursorPos)
  );

  setCursorPos(pos => pos + value.length);

}

  if(action==="Edit"){

    setEditingVar(selectedVar);

setEditBuffer("");

setDisplayExpression(selectedVar + "=");

setInternalExpression("");

setCursorPos(0);
  }

  return;
}



    if(formatMenu){

      const selected =
        formatOptions[formatSelection];

      setFormatMode(selected);
      setFormatMenu(false);

      applyFormat(selected);

    }

    if(varMenu){

  setVarMenu(false);
  setVarSubMenu(true);
  setVarSubSelection(0);

  return;
}

if(varSubMenu){

  const selectedVar =
    varList[varSelection];

  const action =
    varSubOptions[varSubSelection];

  setVarSubMenu(false);

  if(action==="Recall"){

    handleKey(selectedVar);

  }

  if(action==="Edit"){

    setEditingVar(selectedVar);

setEditBuffer("");

setDisplayExpression(selectedVar + "=");

setInternalExpression("");

setCursorPos(0);

  }


  return;
}

if(settingsMenu){

  const list = getSettingsList();
  const selected = list[settingsSelection];

  if(settingsLevel===0){
    setSettingsPath([selected]);
    setSettingsLevel(1);
    setSettingsSelection(0);
    return;
  }

  if(settingsLevel===1){
    setSettingsPath(prev=>[prev[0],selected]);
    setSettingsLevel(2);
    setSettingsSelection(0);
    return;
  }

  if(settingsLevel===2){
    // Just show temporary confirmation
    setResult("Set: " + selected);

    // stay in same level
    return;
  }
}

if(gameMode){

  if(gameScreen==="intro"){
    initBoard(boardSize);
    setGameScreen("playing");
    return;
  }

  if(gameScreen==="sizeMenu"){

  const sizes = [2,3,4];
  const selectedSize = sizes[gameSelection];

  setBoardSize(selectedSize);
  initBoard(selectedSize);   // initialize immediately
  setGameScreen("playing");

  return;
}

  if(gameScreen==="playing"){

    if(board[cursorRow][cursorCol]!=="") return;

    const newBoard = board.map(row=>[...row]);
    newBoard[cursorRow][cursorCol]=currentPlayer;

    const newHistory=[...moveHistory,
      {row:cursorRow,col:cursorCol}
    ];

    if(limitedMode && newHistory.length>boardSize){
      const oldest=newHistory.shift();
      newBoard[oldest.row][oldest.col]="";
    }

    setBoard(newBoard);
    setMoveHistory(newHistory);
    setCurrentPlayer(prev=>prev==="O"?"X":"O");

    return;
  }
}

if(customizeMenu){

  if(customizeLevel===0){

    if(customizeSelection===0){
      setCustomizeLevel(1);
      setCustomizeSelection(0);
    }

    if(customizeSelection===1){
      setCustomizeLevel(2);
      setCustomizeSelection(0);
    }

    return;
  }

  if(customizeLevel===1){
    setThemeColor(colorOptions[customizeSelection]);
    setCustomizeMenu(false);
    return;
  }

  if(customizeLevel===2){
    const shapes=["rect","circle","triangle","star"];
    setKeyShape(shapes[customizeSelection]);
    setCustomizeMenu(false);
    return;
  }
}

  }}
>
OK
</button>

<button
  className="key"
  onClick={() => {

    // 🎮 GAME MODE
    if(gameMode){

      if(gameScreen === "intro"){
        setGameScreen("playing");
        initBoard(boardSize);
        return;
      }

      if(gameScreen === "playing"){
        setCursorCol(c =>
          Math.min(boardSize - 1, c + 1)
        );
        return;
      }

      if(gameScreen === "sizeMenu"){
        setGameScreen("playing");
        initBoard(boardSize);
        return;
      }

    }

    // 🧮 NORMAL CALCULATOR
    handleRightArrow();

  }}
>
  →
</button>

          <button
  className="key"
  onClick={() => {

    if(formatMenu){
      setFormatSelection(formatOptions.length - 1);
    }

    if(varMenu){
    setVarSelection(prev =>
      Math.min(varList.length - 1, prev + 1)
    );
    return;
  }

  if(varSubMenu){
    setVarSubSelection(prev =>
      Math.min(varSubOptions.length - 1, prev + 1)
    );
    return;
  }

  if(formatMenu){
    setFormatSelection(prev =>
      Math.min(formatOptions.length - 1, prev + 1)
    );
    return;
  }

  historyDown();

  }}
>
🢃
</button>


          <button
            className="skey shift-btn"
            onClick={toggleShift}
          >
            SHIFT
          </button>

          <button
  className="key"
  onClick={()=>{
    if(!isOn) return;
    setVarMenu(true);
    setVarSelection(0);
  }}
>
  VARIABLE ⇄ 𝒙
</button>

          <button
  className="key"
  onClick={() => {
    if(!isOn) return;
    setFuncMenu(true);
    setFuncSelection(0);
  }}
>
            FUNCTION ƒ(𝒙)
          </button>

          <button
  className="key"
  onClick={() => {
    if(varMenu){
  setVarSelection(prev =>
    Math.min(varList.length-1, prev+1)
  );
  return;
}

if(varSubMenu){
  setVarSubSelection(prev =>
    Math.min(varSubOptions.length-1, prev+1)
  );
  return;
}

    if(formatMenu){
      setFormatSelection(prev =>
        Math.min(formatOptions.length-1, prev+1)
      );
      return;
    }

    if(fracMode){
      handleKey("↓");
      return;
    }

    if(logMode || rootMode){
      return;
    }

    historyDown();

    if(funcMenu){
  setFuncSelection(prev =>
    Math.min(funcOptions.length - 1, prev + 1)
  );
  return;
}

if(catalogMenu){

  const list =
    catalogLevel === 0
      ? Object.keys(catalogData)
      : catalogData[catalogPath];

  setCatalogSelection(prev =>
    Math.min(list.length-1, prev+1)
  );

  return;
}

if(settingsMenu){
  const list = getSettingsList();
  setSettingsSelection(prev =>
    Math.min(list.length-1, prev+1)
  );
  return;
}

if(gameMode && gameScreen==="playing"){
  setCursorRow(prev=>Math.min(boardSize-1,prev+1));
  return;
}

// 🎮 GAME SIZE MENU
if(gameMode && gameScreen === "sizeMenu"){
  setGameSelection(prev =>
    Math.min(2, prev + 1)
  );
  return;
}

// 🎮 GAME BOARD MOVEMENT
if(gameMode && gameScreen === "playing"){
  setCursorRow(r =>
    Math.min(boardSize - 1, r + 1)
  );
  return;
}

if(customizeMenu){

  if(customizeLevel===0)
    setCustomizeSelection(prev =>
      Math.min(1, prev+1)
    );

  else if(customizeLevel===1)
    setCustomizeSelection(prev =>
      Math.min(colorOptions.length-1, prev+1)
    );

  else if(customizeLevel===2)
    setCustomizeSelection(prev =>
      Math.min(3, prev+1)
    );

  return;
}

  }}
>
↓
</button>

          <button className="key" onClick={()=>{
  setCatalogMenu(true);
  setCatalogLevel(0);
  setCatalogSelection(0);
}}>
            CATALOG 🕮
          </button>

          <button
  className="key"
  onClick={() => {

    if(gameMode){
      setGameScreen("sizeMenu");
      setGameSelection(0);
      return;
    }

  }}
>
  TOOLS ∘∘∘
</button>



                    {/* X button */}
          <button
            className="key"
            onClick={() => handleKey("𝒙", "QR")}
          >
            <span className="shift-label">
              QR
            </span>

            <span className="main-label">
              𝒙
            </span>
          </button>


          {/* fraction */}
          <button
  className="key"
  onClick={startFraction}
>
  <span className="shift-label">
    ◼×◼/◼
  </span>

  <span className="main-label">
    ◼/◼
  </span>
</button>


          {/* square root */}
          <button
  className="key"
  onClick={() =>
    shift
      ? startCustomRoot()
      : handleKey("√(")
  }
>
  <span className="shift-label">
    <sup>◼</sup>√◻
  </span>

  <span className="main-label">
    √◼
  </span>
</button>


          {/* power */}
          <button
            className="key"
            onClick={() => handleKey("^", "^-1")}
          >
            <span className="shift-label">
              ◼<sup>(-1)</sup>
            </span>

            <span className="main-label">
              ◼<sup>◻</sup>
            </span>
          </button>


          {/* square / log */}
          <button
            className="key"
            onClick={() => handleKey("^2", "log10(")}
          >
            <span className="shift-label">
              log
            </span>

            <span className="main-label">
              ◼²
            </span>
          </button>


          <button
  className="key"
  onClick={() => {
    if (shift) {
      handleKey("ln(");
    } else {
      startCustomLog();
    }
  }}
>
  <span className="shift-label">
    ln
  </span>

  <span className="main-label">
    log<sub>◼</sub>◻
  </span>
</button>



          {/* ANS */}
          <button
            className="key"
            onClick={() => handleKey("ANS")}
          >
            ANS
          </button>


          {/* sin */}
          <button
            className="key"
            onClick={() => handleKey("sin(", "asin(")}
          >
            <span className="shift-label">
              sin⁻¹
            </span>

            <span className="main-label">
              sin
            </span>
          </button>


          {/* cos */}
          <button
            className="key"
            onClick={() => handleKey("cos(", "acos(")}
          >
            <span className="shift-label">
              cos⁻¹
            </span>

            <span className="main-label">
              cos
            </span>
          </button>


          {/* tan */}
          <button
            className="key"
            onClick={() => handleKey("tan(", "atan(")}
          >
            <span className="shift-label">
              tan⁻¹
            </span>

            <span className="main-label">
              tan
            </span>
          </button>


          {/* ( */}
          <button
            className="key"
            onClick={() => handleKey("(", "=")}
          >
            <span className="shift-label">
              =
            </span>

            <span className="main-label">
              (
            </span>
          </button>


          {/* ) */}
          <button
            className="key"
            onClick={() => handleKey(")", ",")}
          >
            <span className="shift-label">
              ,
            </span>

            <span className="main-label">
              )
            </span>
          </button>
        </div>



        {/* BOTTOM SECTION */}

        <div className="bottom-section">


          {/* 7 */}
          <button
            className="key"
            onClick={() => handleKey("7", "π")}
          >
            <span className="shift-label">
              π
            </span>

            <span className="main-label">
              7
            </span>
          </button>


          {/* 8 */}
          <button
            className="key"
            onClick={() => handleKey("8", "e")}
          >
            <span className="shift-label">
              e
            </span>

            <span className="main-label">
              8
            </span>
          </button>


          {/* 9 */}
          <button
            className="key"
            onClick={() => handleKey("9", "i")}
          >
            <span className="shift-label">
              i
            </span>

            <span className="main-label">
              9
            </span>
          </button>


          {/* INS / Delete */}
          <button
            className="key"
            onClick={() => handleKey("⌫", "INS")}
          >
            <span className="shift-label">
              INS
            </span>

            <span className="main-label">
              ⌫
            </span>
          </button>


          {/* AC / OFF */}
          <button
            className="key"
            onClick={acPressed}
          >
            <span className="shift-label">
              OFF
            </span>

            <span className="main-label">
              AC
            </span>
          </button>



          {/* 4 */}
          <button
            className="key"
            onClick={() => handleKey("4", "A")}
          >
            <span className="shift-label">
              A
            </span>

            <span className="main-label">
              4
            </span>
          </button>


          {/* 5 */}
          <button
            className="key"
            onClick={() => handleKey("5", "B")}
          >
            <span className="shift-label">
              B
            </span>

            <span className="main-label">
              5
            </span>
          </button>


          {/* 6 */}
          <button
            className="key"
            onClick={() => handleKey("6", "C")}
          >
            <span className="shift-label">
              C
            </span>

            <span className="main-label">
              6
            </span>
          </button>


          {/* multiply */}
          <button
            className="key"
            onClick={() => handleKey("×")}
          >
            ×
          </button>


          {/* divide */}
          <button
            className="key"
            onClick={() => handleKey("÷")}
          >
            ÷
          </button>

          {/* 1 */}
          <button
            className="key"
            onClick={() => handleKey("1", "D")}
          >
            <span className="shift-label">
              D
            </span>

            <span className="main-label">
              1
            </span>
          </button>


          {/* 2 */}
          <button
            className="key"
            onClick={() => handleKey("2", "E")}
          >
            <span className="shift-label">
              E
            </span>

            <span className="main-label">
              2
            </span>
          </button>


          {/* 3 */}
          <button
            className="key"
            onClick={() => handleKey("3", "F")}
          >
            <span className="shift-label">
              F
            </span>

            <span className="main-label">
              3
            </span>
          </button>


          {/* plus */}
          <button
            className="key"
            onClick={() => {

  if(shift && result !== ""){

    const value = Number(result);

    const d = Math.floor(value);

    const mFloat = (value - d) * 60;
    const m = Math.floor(mFloat);

    const s = ((mFloat - m) * 60).toFixed(0);

    const dms = `${d}°${m}′${s}″`;

    setDisplayExpression(dms);
    setInternalExpression(value.toString());
    setCursorPos(dms.length);

    setShift(false);
    return;

  }

  handleKey("+");

}}
          >
            <span className="shift-label">
              ° ′ ″
            </span>

            <span className="main-label">
              +
            </span>
          </button>


          {/* minus */}
          <button
            className="key"
            onClick={() => handleKey("―", "-")}
          >
            <span className="shift-label">
              −
            </span>

            <span className="main-label">
              ―
            </span>
          </button>



          {/* 0 */}
          <button
            className="key"
            onClick={() => handleKey("0", "x")}
          >
            <span className="shift-label">
              𝒙
            </span>

            <span className="main-label">
              0
            </span>
          </button>


          {/* decimal */}
          <button
            className="key"
            onClick={() => handleKey(".", "y")}
          >
            <span className="shift-label">
              𝐲
            </span>

            <span className="main-label">
              .
            </span>
          </button>


          {/* ×10^ */}
          <button
  className="key"
  onClick={() => handleKey("×10^(", "z")}
>
  <span className="shift-label">
    z
  </span>

  <span className="main-label">
    ×10<sup>◻</sup>
  </span>
</button>


          <button
  className="key"
  onClick={() => {

    if(!isOn || result==="") return;

    setFormatMenu(true);
    setFormatSelection(0);

  }}
>
  FORMAT
</button>


          {/* EXE */}
          <button
            className="key"
            onClick={() => handleKey("EXE")}
          >
            <span className="shift-label">
              ≈
            </span>

            <span className="main-label">
              EXE
            </span>
          </button>


        </div>

      </div>

    </div>

  );

}


export default App;
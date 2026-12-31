// GitHub Pages serves the root of main. Rebuild these assets after editing src.
// site/react17.js contains React and ReactDOM from the existing v17.0.2 production build with its licenses.
const fs = require('node:fs');
const read = file => fs.readFileSync('src/'+file,'utf8');
const plain = file => read(file).replace(/^import .*$/gm,'').replace('export default function','function');
fs.writeFileSync('site/tracker.css',read('App.css')+read('Coin.css'));
fs.writeFileSync('site/tracker.js',[
  "const { React, ReactDOM } = window, {useEffect,useState} = React;",
  "const Coin=(()=>{",plain('Coin.js'),"return Coin;})();",plain('App.js'),
  'ReactDOM.render(h(App),document.getElementById("root"));',''
].join('\n'));

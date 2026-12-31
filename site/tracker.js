const { React, ReactDOM } = window, {useEffect,useState} = React;
const Coin=(()=>{



const money = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:6});
const h = React.createElement;
function rupees(n) {
  return Number.isFinite(n) ? money.format(n) : '—';
}
function Coin({coin}) {
  const delta = coin.price_change_percentage_24h;
  const symbol = coin.symbol.toUpperCase();
  return h('tr',null,
    h('th',{scope:'row'},h('b',null,coin.name),h('small',null,symbol)),
    h('td',null,rupees(coin.current_price)),
    h('td',{className:delta < 0 ? 'loss' : 'gain'},Number.isFinite(delta) ? (delta > 0 ? '+' : '') + delta.toFixed(2)+'%' : '—'),
    h('td',null,rupees(coin.total_volume)),
    h('td',null,rupees(coin.market_cap))
  );
}

return Coin;})();




const h = React.createElement;
const directory = [
  ['Bitcoin','BTC'],['Ethereum','ETH'],['Tether','USDT'],['XRP','XRP'],['Solana','SOL'],['Dogecoin','DOGE'],
  ['Cardano','ADA'],['Litecoin','LTC'],['Stellar','XLM'],['Chainlink','LINK'],['Avalanche','AVAX'],
  ['Polkadot','DOT'],['Bitcoin Cash','BCH'],['Uniswap','UNI'],['Shiba Inu','SHIB'],['Cosmos','ATOM']
].map(([name,symbol])=>({name,symbol,id:symbol}));

async function request(url) {
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(),6500);
  try {
    const response = await fetch(url,{signal:controller.signal});
    if (!response.ok) throw Error('No market data');
    return await response.json();
  } finally { clearTimeout(timer); }
}
async function markets() {
  try {
    const result = await request('https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=100&page=1&sparkline=false');
    const coins = result.filter(c=>c && typeof c.symbol==='string' && typeof c.name==='string' && Number.isFinite(c.current_price));
    if (coins.length) return {coins,source:'CoinGecko'};
  } catch {}
  const result = await request('https://api.coinbase.com/v2/exchange-rates?currency=INR');
  const coins = directory.map(c=>({...c,current_price:1/Number(result.data.rates[c.symbol])})).filter(c=>Number.isFinite(c.current_price)&&c.current_price>0);
  if (!coins.length) throw Error('No rates');
  return {coins,source:'Coinbase · spot prices only'};
}

function App(){
  const [query,setQuery] = useState('');
  const [version,refresh] = useState(0);
  const [list,setList] = useState(directory);
  const [status,setStatus] = useState('');
  const [busy,setBusy] = useState(true);
  useEffect(()=>{
    let active=true;
    setBusy(true);
    markets().then(({coins,source})=>{
      if (!active) return;
      setList(coins);
      setStatus(source+' · fetched '+new Date().toLocaleTimeString());
    }).catch(()=>{
      if (!active) return;
      setList(directory);
      setStatus('Price feeds unavailable. Showing names and symbols only.');
    }).finally(()=>{if(active) setBusy(false);});
    return ()=>{active=false;};
  },[version]);
  const rows = list.filter(c=>(c.name+' '+c.symbol).toLowerCase().includes(query.trim().toLowerCase()));
  return h('main',null,
    h('header',null,h('div',null,h('small',null,'MARKETS   /   INR'),h('h1',null,'Crypto Tracker')),
      h('button',{disabled:busy,onClick:()=>refresh(v=>v+1)},busy?'Updating…':'↻ Refresh')),
    h('input',{'aria-label':'Search by coin or symbol',type:'search',value:query,onChange:e=>setQuery(e.target.value),placeholder:'Search by name or symbol, e.g. BTC'}),
    h('p',{role:'status'},busy?'Fetching INR prices…':status),
    h('div',{className:'scroll'},h('table',null,
      h('thead',null,h('tr',null,['Asset','Price','24h','Volume','Market cap'].map(label=>h('th',{key:label},label)))),
      h('tbody',null,rows.map(coin=>h(Coin,{key:coin.id,coin}))))),
    !rows.length && h('p',null,'No matches. Try another coin or symbol.'),
    h('footer',null,'INR · Refresh for a new snapshot. A dash means data is unavailable.')
  );
}

ReactDOM.render(h(App),document.getElementById("root"));

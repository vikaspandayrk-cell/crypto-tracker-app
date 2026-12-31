import React from 'react';
import './Coin.css';

const money = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:6});
const h = React.createElement;
function rupees(n) {
  return Number.isFinite(n) ? money.format(n) : '—';
}
export default function Coin({coin}) {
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

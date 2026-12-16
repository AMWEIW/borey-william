import { useMemo, useState } from 'react';
import { VILLAS } from '../data/villas';

const priceOf = (price: string) => Number(price.replace(/[^\d]/g, ''));
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

interface HomeToolsProps { onNavigate: (to: string) => void }

export function HomeTools({ onNavigate }: HomeToolsProps) {
  const [budget, setBudget] = useState('');
  const [familySize, setFamilySize] = useState('');
  const [space, setSpace] = useState('');
  const [price, setPrice] = useState('');
  const [downPayment, setDownPayment] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [calculated, setCalculated] = useState(false);

  const suggestions = useMemo(() => VILLAS.filter((villa) => {
    const land = Number(villa.lotSize.replace(/[^\d]/g, ''));
    return (!budget || priceOf(villa.price) <= Number(budget)) &&
      (!familySize || villa.bedrooms >= Number(familySize)) &&
      (!space || (space === 'compact' ? land <= 300 : land > 300));
  }).sort((a, b) => priceOf(a.price) - priceOf(b.price)), [budget, familySize, space]);

  const monthlyPayment = (() => {
    const principal = Number(price) - Number(downPayment);
    const months = Number(years) * 12;
    const monthlyRate = Number(rate) / 1200;
    if (!calculated || principal <= 0 || months <= 0 || Number(rate) < 0) return null;
    if (monthlyRate === 0) return principal / months;
    return principal * monthlyRate / (1 - (1 + monthlyRate) ** -months);
  })();

  return (
    <section className="section home-tools" id="find-home">
      <div className="container">
        <div className="tools-heading"><p className="eyebrow">A GOOD PLACE TO START</p><h2 className="section-title">Find Your Home</h2></div>
        <div className="tools-grid">
          <form className="tool-panel quiz-panel" onSubmit={(e) => e.preventDefault()}>
            <p className="eyebrow">HOME FINDER</p><h3>What fits your family?</h3>
            <label>Budget (USD)<select value={budget} onChange={(e) => setBudget(e.target.value)}><option value="">Any listed price</option><option value="250000">Up to $250,000</option><option value="450000">Up to $450,000</option><option value="750000">Up to $750,000</option></select></label>
            <label>Bedrooms needed<select value={familySize} onChange={(e) => setFamilySize(e.target.value)}><option value="">No preference</option><option value="3">3 or more</option><option value="4">4 or more</option></select></label>
            <label>Land preference<select value={space} onChange={(e) => setSpace(e.target.value)}><option value="">No preference</option><option value="compact">Up to 300 m²</option><option value="roomy">More than 300 m²</option></select></label>
            <div className="quiz-results" aria-live="polite"><h4>{suggestions.length ? 'Homes to explore' : 'No listed home matches all choices'}</h4>{suggestions.length ? <ul>{suggestions.map((villa) => <li key={villa.id}><a href={`/villas/${villa.id}`} onClick={(e) => { e.preventDefault(); onNavigate(`/villas/${villa.id}`); }}>{villa.name}</a><span>{villa.bedrooms} bedrooms · {villa.lotSize} · {villa.price}</span></li>)}</ul> : <p>Try changing a preference or ask our team about other options.</p>}</div>
          </form>

          <form className="tool-panel payment-panel" onSubmit={(e) => { e.preventDefault(); setCalculated(true); }}>
            <p className="eyebrow">PLAN WITH A CLEAR VIEW</p><h3>Monthly payment estimate</h3>
            <p className="tool-note">An estimate only. Enter loan terms from your lender; this is not a financing offer.</p>
            <label>Home price (USD)<input type="number" min="1" inputMode="decimal" value={price} onChange={(e) => { setPrice(e.target.value); setCalculated(false); }} placeholder="e.g. 224000" required /></label>
            <label>Down payment (USD)<input type="number" min="0" inputMode="decimal" value={downPayment} onChange={(e) => { setDownPayment(e.target.value); setCalculated(false); }} placeholder="Enter amount" required /></label>
            <div className="tool-field-row"><label>Annual interest (%)<input type="number" min="0" step="0.01" inputMode="decimal" value={rate} onChange={(e) => { setRate(e.target.value); setCalculated(false); }} placeholder="Enter rate" required /></label><label>Term (years)<input type="number" min="1" max="50" inputMode="numeric" value={years} onChange={(e) => { setYears(e.target.value); setCalculated(false); }} placeholder="Enter years" required /></label></div>
            <button className="btn" type="submit">Calculate estimate</button>
            {monthlyPayment !== null && <p className="payment-result" role="status">Estimated monthly payment: <strong>{usd.format(monthlyPayment)}</strong><small>Principal and interest only. Excludes taxes, fees, insurance, and lender charges.</small></p>}
            {calculated && monthlyPayment === null && <p className="tool-validation" role="alert">Down payment must be less than the home price.</p>}
          </form>
        </div>
        <div className="site-plan-placeholder"><div><p className="eyebrow">UNIT AVAILABILITY</p><h3>Explore the site plan</h3><p>Availability by lot has not been provided. Request the latest release plan from our sales team.</p></div><span className="placeholder-tag">Current unit map needed</span></div>
      </div>
    </section>
  );
}

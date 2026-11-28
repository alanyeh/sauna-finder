import { Link } from 'react-router-dom';
import logo from './komma-logo.json';
import './komma-drawing';
import './KommaNav.css';
export default function KommaNav() {
 return <header className="km-header km">
  <a className="km-logo" href="https://kommasauna.com/" aria-label="KOMMA home" dangerouslySetInnerHTML={{__html:logo}} />
  <nav className="km-main-nav" aria-label="Main navigation">
   <a href="https://kommasauna.com/collections/cotton-sauna-hats">Shop</a><a href="https://kommasauna.com/pages/about-us">Our story</a><a href="https://kommasauna.com/blogs/sauna-hat-education">Journal</a><Link to="/" aria-current="location">Sauna Finder</Link>
  </nav>
  <div className="km-utilities"><form method="post" action="https://kommasauna.com/localization"><input type="hidden" name="form_type" value="localization"/><input type="hidden" name="return_to" value="/collections/cotton-sauna-hats"/><select className="km-currency-select" name="country_code" aria-label="Shop currency" defaultValue="US" onChange={e=>e.currentTarget.form.requestSubmit()}><option value="US">USD $</option><option value="CA">CAD $</option><option value="GB">GBP £</option></select></form>
   <a className="km-cart" href="https://kommasauna.com/cart" aria-label="Shopping bag"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.392 6.875h13.216v8.016c0 .567-.224 1.112-.624 1.513-.4.402-.941.627-1.506.627H5.522a2.13 2.13 0 0 1-1.506-.627 2.15 2.15 0 0 1-.624-1.513zM8.818 2.969h2.333c.618 0 1.211.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.313c0-.622.246-1.218.683-1.658a2.33 2.33 0 0 1 1.65-.686"/></svg></a>
  </div>
 </header>;
}

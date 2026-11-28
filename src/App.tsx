import './App.css'
import { DayCounter } from './dayCounter.tsx'
import { heroItem } from './heroItem.tsx'
import { itineraryData } from './itineraryData.tsx'
import { TravelView } from './travelView.tsx'

function App() {
  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="site-header__brand" href="#top">
          <span aria-hidden="true">✳</span>
          <span>Winter in NYC</span>
        </a>
        <p>Your winter getaway</p>
        <span className="site-header__avatar" aria-label="New York">NY</span>
      </header>

      <div id="top">{heroItem()}</div>
      <DayCounter />
      <TravelView
          trip={itineraryData.trip}
          accommodation={itineraryData.trip.accommodation}
      />
    </main>
  )
}

export default App

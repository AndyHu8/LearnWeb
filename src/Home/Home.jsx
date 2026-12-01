import './Home.css'
import { GoNorthStar } from "react-icons/go";

function Home() {
  return (
    <section className='home-wrapper'>
        <p><GoNorthStar className='star-icon'/> Die Zukunft des Lernens</p>
        <h1>Transformiere dein Lernmaterial in das KI-Werkzeug der Zukunft!</h1>
        <h2>Lade deine Lernmaterialien hoch und verwandle sie mithilfe unserer KI in intelligente Lernkarten. Lerne effizienter, 
          festige dein Wissen und erreiche deine Lernziele schneller.</h2>
        <div className='home-buttons'>
            <button className='start-button'>Starte deine Reise</button>
            <button className='login-button'>Coming soon</button>
        </div>
    </section>
  );
}

export default Home;
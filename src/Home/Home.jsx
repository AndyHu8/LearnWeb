import './Home.css'

function Home() {
  return (
    <section className='home-wrapper'>
        <p>Next-generation of learning</p>
        <h1>Transform PDFs into Powerful Study Tools</h1>
        <h2>Upload your course materials and let our intelligent engine generate highly effective flashcards.
            Master your subjects faster with scientifically-proven spaced repetition.</h2>
        <div className='home-buttons'>
            <button>Start Learning Free</button>
            <button>Sign In</button>
        </div>
    </section>
  );
}

export default Home;
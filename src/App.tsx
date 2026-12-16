import "./App.css";

function App() {
  return (
    <>
      <header>
        <button>{/*<i class="fi fi-ss-menu-burger"></i>*/}</button>
        <h1 className="font-mono">Yusha</h1>
        <nav>
          <ol className="flex flex-row place-content-around">
            <li>
              <a href="https://www.atypography.com/">About</a> {/* dummy link */}
            </li>
            <li>Contact</li>
            <li>Experience</li>
            <li>Portfolio</li>
            <li>Skills</li>
            <li>Shelf</li>
          </ol>
        </nav>
      </header>
      <main>
        <div>
          {/*About links here*/}
          <img></img>
          <p>
            <span className="bold">About Me</span> <br />I am John Citizen and I love a classic
            hot-dog. I've got
            a ticket to the 13 Hongs Cultural Park in Guangzhou and a phrasebook in Spanish. I
            take long walks on the beach when I run out of ketchup and mustard for my hot-dogs.
          </p>
        </div>
        <div>
          <p>Your Time</p>
          <p>My Time</p>
          {/*<embed>Google Calendar</embed>*/}
        </div>
      </main>
    </>
  );
}

export default App

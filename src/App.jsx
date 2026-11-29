
import React, { useState } from 'react'

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div>
      <header>
        <h2>🏏 CRICKET AUCTION</h2>
        <p>PLAY • BID • WIN</p>
      </header>

      <main>
        {page === 'home' && (
          <section>
            <h1>Welcome to Cricket Auction</h1>
            <p>
              Register as a player and become part
              of an exciting cricket tournament.
            </p>

            <button onClick={() => setPage('register')}>
              Player Registration
            </button>

            <button onClick={() => setPage('organizer')}>
              Organizer Login
            </button>
          </section>
        )}

        {page === 'register' && (
          <section>
            <h1>Player Registration</h1>

            <form>
              <input placeholder="Full Name" required />
              <input placeholder="Mobile Number" required />
              <input placeholder="Age" type="number" />
              
              <select required defaultValue="">
                <option value="" disabled>
                  Select Playing Role
                </option>
                <option>Batsman</option>
                <option>Bowler</option>
                <option>All-rounder</option>
                <option>Wicketkeeper</option>
              </select>

              <select>
                <option value="">Batting Style</option>
                <option>Right Handed</option>
                <option>Left Handed</option>
              </select>

              <input placeholder="Bowling Style" />
              <textarea placeholder="Cricket Experience" />

              <button type="button">
                Continue to OTP Verification
              </button>
            </form>

            <button onClick={() => setPage('home')}>
              Back to Home
            </button>
          </section>
        )}

        {page === 'organizer' && (
          <section>
            <h1>Organizer Login</h1>
            <p>Secure administrator access</p>
            <p>Organizer authentication will be configured next.</p>
            <button onClick={() => setPage('home')}>
              Back to Home
            </button>
          </section>
        )}
      </main>
    </div>
  )
}

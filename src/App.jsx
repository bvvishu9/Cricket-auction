
import React, { useState } from 'react'
import { supabase } from './supabase'
import './style.css'

export default function App() {
  const [step, setStep] = useState('home')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    age: '',
    playing_role: '',
    batting_style: '',
    bowling_style: '',
    experience: ''
  })
  const [otp, setOtp] = useState('')

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function sendOTP(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const phone = form.phone.trim()

      if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
        throw new Error('Enter phone number with country code, e.g. +919876543210')
      }

      const { error } = await supabase.auth.signInWithOtp({
        phone
      })

      if (error) throw error

      setStep('otp')
      setMessage('OTP sent successfully!')
    } catch (error) {
      setMessage(error.message)
    }

    setLoading(false)
  }

  async function verifyOTP(e) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        phone: form.phone.trim(),
        token: otp.trim(),
        type: 'sms'
      })

      if (error) throw error

      const user = data.user

      const { error: saveError } = await supabase
        .from('players')
        .insert({
          user_id: user.id,
          full_name: form.full_name.trim(),
          phone: form.phone.trim(),
          age: form.age ? Number(form.age) : null,
          playing_role: form.playing_role,
          batting_style: form.batting_style,
          bowling_style: form.bowling_style,
          experience: form.experience
        })

      if (saveError) throw saveError

      setStep('success')
    } catch (error) {
      setMessage(error.message)
    }

    setLoading(false)
  }

  return (
    <div>
      <header>
        <h2>🏏 CRICKET AUCTION</h2>
        <p>PLAY • BID • WIN</p>
      </header>

      <main>
        {step === 'home' && (
          <section>
            <h1>Welcome to Cricket Auction</h1>
            <p>Register now and become part of our tournament!</p>
            <button onClick={() => setStep('register')}>
              Player Registration
            </button>
          </section>
        )}

        {step === 'register' && (
          <section>
            <h1>Player Registration</h1>

            <form onSubmit={sendOTP}>
              <input
                name="full_name"
                placeholder="Full Name"
                value={form.full_name}
                onChange={update}
                required
              />

              <input
                name="phone"
                placeholder="Mobile number e.g. +919876543210"
                value={form.phone}
                onChange={update}
                required
              />

              <input
                name="age"
                type="number"
                placeholder="Age"
                min="10"
                max="100"
                value={form.age}
                onChange={update}
              />

              <select name="playing_role" value={form.playing_role}
                onChange={update} required>
                <option value="">Select Playing Role</option>
                <option>Batsman</option>
                <option>Bowler</option>
                <option>All-rounder</option>
                <option>Wicketkeeper</option>
              </select>

              <select name="batting_style" value={form.batting_style}
                onChange={update}>
                <option value="">Batting Style</option>
                <option>Right Handed</option>
                <option>Left Handed</option>
              </select>

              <input
                name="bowling_style"
                placeholder="Bowling Style"
                value={form.bowling_style}
                onChange={update}
              />

              <textarea
                name="experience"
                placeholder="Cricket Experience"
                value={form.experience}
                onChange={update}
              />

              <button disabled={loading} type="submit">
                {loading ? 'Please wait...' : 'Send OTP'}
              </button>
            </form>

            <button onClick={() => setStep('home')}>Back</button>
          </section>
        )}

        {step === 'otp' && (
          <section>
            <h1>Verify Mobile Number</h1>
            <p>Enter the OTP sent to {form.phone}</p>

            <form onSubmit={verifyOTP}>
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                inputMode="numeric"
                maxLength="6"
                required
              />

              <button disabled={loading} type="submit">
                {loading ? 'Verifying...' : 'Verify & Register'}
              </button>
            </form>
          </section>
        )}

        {step === 'success' && (
          <section>
            <h1>Registration Successful!</h1>
            <p>Your player registration has been submitted.</p>
          </section>
        )}

        {message && <p role="status">{message}</p>}
      </main>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Calendar as CalendarIcon, Clock, CreditCard, ChevronRight, CheckCircle2, DollarSign, Loader2 } from 'lucide-react'

export default function MentorshipBookingPage() {
  const [selectedTopic, setSelectedTopic] = useState('YouTube Strategy Breakdown')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [isBooking, setIsBooking] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  const handleCheckout = async () => {
    if (!selectedDate || !selectedTime) return
    setIsBooking(true)
    
    try {
      const res = await fetch('/api/book-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: selectedTopic, date: selectedDate, time: selectedTime })
      })
      const data = await res.json()
      
      if (data.url) {
        // Redirect to simulated or real stripe checkout
        window.location.href = data.url
      } else {
        // Fallback for simulation if no URL
        setBookingSuccess(true)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsBooking(false)
    }
  }

  if (bookingSuccess) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-20 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-400" />
        </div>
        <h2 className="text-4xl font-bold mb-4">Session Request Received</h2>
        <p className="text-gray-400 text-lg mb-8">
          Your 1-on-1 mentorship session for <strong className="text-white">{selectedTopic}</strong> is pending payment confirmation.
        </p>
        <button 
          onClick={() => window.location.href = '/dashboard'}
          className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
        >
          Return to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="w-full max-w-5xl mx-auto pb-20">
      <header className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2">1-on-1 Mentorship Booking</h2>
        <p className="text-gray-400">Book an exclusive, high-impact strategy session with the Academy founder.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Topic Selection */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-blue-600/20 text-blue-400 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span> 
              Select a Topic
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['YouTube Strategy Breakdown', 'Agentic AI Code Review', 'Enterprise CEO Scaling', 'Antigravity Environment Setup'].map((topic) => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`p-4 rounded-xl border text-left transition-all ${selectedTopic === topic ? 'border-blue-500 bg-blue-900/20' : 'border-white/10 bg-white/5 hover:border-white/30'}`}
                >
                  <div className="font-semibold">{topic}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time Selection */}
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-purple-600/20 text-purple-400 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span> 
              Select Date & Time
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Date</label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-purple-500 text-white [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Time (EST)</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select 
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full bg-[#111] border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-purple-500 appearance-none text-white"
                  >
                    <option value="" disabled>Select a time</option>
                    <option value="10:00 AM">10:00 AM EST</option>
                    <option value="1:00 PM">1:00 PM EST</option>
                    <option value="4:00 PM">4:00 PM EST</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Checkout Summary */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-blue-900/20 to-purple-900/20 border border-white/10 rounded-2xl p-6 sticky top-6 shadow-2xl">
            <h3 className="text-xl font-bold mb-6">Booking Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-gray-400">Duration</span>
                <span className="font-semibold">60 Minutes</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-gray-400">Topic</span>
                <span className="font-semibold text-right max-w-[150px]">{selectedTopic}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-gray-400">Format</span>
                <span className="font-semibold">Google Meet</span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-lg font-bold">Total Due</span>
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">$1,000</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={isBooking || !selectedDate || !selectedTime}
              className="w-full py-4 bg-white hover:bg-gray-200 text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {isBooking ? <Loader2 className="w-5 h-5 animate-spin" /> : <CreditCard className="w-5 h-5" />}
              {isBooking ? 'Processing...' : 'Checkout via Stripe'}
            </button>
            <p className="text-xs text-center text-gray-500 mt-4 flex items-center justify-center gap-1">
              <DollarSign className="w-3 h-3" /> Secure payments powered by Stripe
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

import React, { useState, useEffect } from 'react';
import { Calendar, BookOpen, Plus, Home, TrendingUp } from 'lucide-react';

// Spaced repetition algorithm - calculates next review date
const calculateNextReview = (ease, interval) => {
  const now = new Date();
  now.setDate(now.getDate() + interval);
  return now.toISOString().split('T')[0];
};

const initialFlashcards = [
  { id: 1, french: "Bonjour", english: "Hello", ease: 2.5, interval: 1, nextReview: new Date().toISOString().split('T')[0] },
  { id: 2, french: "Merci", english: "Thank you", ease: 2.5, interval: 1, nextReview: new Date().toISOString().split('T')[0] },
  { id: 3, french: "Au revoir", english: "Goodbye", ease: 2.5, interval: 2, nextReview: new Date().toISOString().split('T')[0] },
  { id: 4, french: "S'il vous plaît", english: "Please", ease: 2.5, interval: 1, nextReview: new Date().toISOString().split('T')[0] },
  { id: 5, french: "Comment allez-vous?", english: "How are you?", ease: 2.5, interval: 3, nextReview: new Date().toISOString().split('T')[0] },
];

export default function FrenchLearningApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [flashcards, setFlashcards] = useState(initialFlashcards);
  const [journals, setJournals] = useState([
    { id: 1, date: '2025-10-03', content: 'Aujourd\'hui, j\'ai appris des nouveaux mots. C\'était intéressant!' },
    { id: 2, date: '2025-10-04', content: 'Je pratique le français chaque jour. C\'est difficile mais amusant.' },
  ]);
  const [flippedCards, setFlippedCards] = useState(new Set());
  const [currentJournal, setCurrentJournal] = useState('');
  const [isNewJournal, setIsNewJournal] = useState(false);
  const [journalKey, setJournalKey] = useState(0);

  const today = new Date().toISOString().split('T')[0];
  
  const getDueFlashcards = () => {
    return flashcards.filter(card => card.nextReview <= today);
  };

  const getStreak = () => {
    if (journals.length === 0) return 0;
    const sortedDates = [...new Set(journals.map(j => j.date))].sort().reverse();
    let streak = 0;
    let checkDate = new Date(today);
    
    for (let date of sortedDates) {
      const journalDate = new Date(date);
      const diffDays = Math.floor((checkDate - journalDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays === streak) {
        streak++;
      } else if (diffDays > streak) {
        break;
      }
    }
    return streak;
  };

  const handleCardFlip = (id) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleCardReview = (id, quality) => {
    setFlashcards(prev => prev.map(card => {
      if (card.id === id) {
        let newEase = card.ease;
        let newInterval = card.interval;
        
        if (quality === 'hard') {
          newEase = Math.max(1.3, card.ease - 0.2);
          newInterval = Math.max(1, Math.floor(card.interval * 0.5));
        } else if (quality === 'good') {
          newInterval = Math.ceil(card.interval * card.ease);
        } else if (quality === 'easy') {
          newEase = card.ease + 0.15;
          newInterval = Math.ceil(card.interval * card.ease * 1.3);
        }
        
        return {
          ...card,
          ease: newEase,
          interval: newInterval,
          nextReview: calculateNextReview(newEase, newInterval)
        };
      }
      return card;
    }));
    
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const saveJournal = () => {
    if (currentJournal.trim()) {
      const newJournal = {
        id: Date.now(),
        date: today,
        content: currentJournal
      };
      setJournals(prev => [newJournal, ...prev]);
      setCurrentJournal('');
      setIsNewJournal(false);
      setCurrentPage('journals');
    }
  };

  const NavBar = () => (
    <div className="flex justify-around border-t border-gray-200 bg-white p-4">
      <button onClick={() => setCurrentPage('home')} className={`flex flex-col items-center gap-1 ${currentPage === 'home' ? 'text-blue-600' : 'text-gray-600'}`}>
        <Home size={24} />
        <span className="text-xs">Home</span>
      </button>
      <button onClick={() => setCurrentPage('flashcards')} className={`flex flex-col items-center gap-1 ${currentPage === 'flashcards' ? 'text-blue-600' : 'text-gray-600'}`}>
        <BookOpen size={24} />
        <span className="text-xs">Flashcards</span>
      </button>
      <button onClick={() => setCurrentPage('journals')} className={`flex flex-col items-center gap-1 ${currentPage === 'journals' ? 'text-blue-600' : 'text-gray-600'}`}>
        <TrendingUp size={24} />
        <span className="text-xs">Journals</span>
      </button>
      <button onClick={() => setCurrentPage('calendar')} className={`flex flex-col items-center gap-1 ${currentPage === 'calendar' ? 'text-blue-600' : 'text-gray-600'}`}>
        <Calendar size={24} />
        <span className="text-xs">Calendar</span>
      </button>
    </div>
  );

  const HomePage = () => {
    const dueCards = getDueFlashcards();
    const streak = getStreak();
    
    return (
      <div className="p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Bonjour! 🇫🇷</h1>
          <p className="text-gray-600">Keep up your French learning journey</p>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Current Streak</p>
              <p className="text-4xl font-bold">{streak} days 🔥</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
            <h3 className="font-semibold text-lg mb-2">Flashcards Due Today</h3>
            <p className="text-3xl font-bold text-blue-600">{dueCards.length}</p>
            <button 
              onClick={() => setCurrentPage('flashcards')}
              className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Review Now
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
            <h3 className="font-semibold text-lg mb-2">Quick Journal</h3>
            <p className="text-sm text-gray-600 mb-3">Write in French to practice</p>
            <button 
              onClick={() => {
                setIsNewJournal(true);
                setCurrentPage('journals');
              }}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              New Journal Entry
            </button>
          </div>
        </div>
      </div>
    );
  };

  const FlashcardsPage = () => {
    const dueCards = getDueFlashcards();
    
    return (
      <div className="p-6 space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Flashcards of the Day</h2>
        <p className="text-gray-600">{dueCards.length} cards to review</p>
        
        {dueCards.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">All done for today! 🎉</p>
            <p className="text-gray-500 mt-2">Come back tomorrow for more practice</p>
          </div>
        ) : (
          <div className="space-y-4">
            {dueCards.map(card => (
              <div key={card.id} className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
                <div 
                  onClick={() => handleCardFlip(card.id)}
                  className="cursor-pointer min-h-32 flex items-center justify-center"
                >
                  {!flippedCards.has(card.id) ? (
                    <div className="text-center">
                      <p className="text-sm text-gray-500 mb-2">French</p>
                      <p className="text-2xl font-bold text-gray-800">{card.french}</p>
                      <p className="text-sm text-gray-400 mt-4">Tap to reveal</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-sm text-gray-500 mb-2">English</p>
                      <p className="text-2xl font-bold text-blue-600">{card.english}</p>
                    </div>
                  )}
                </div>
                
                {flippedCards.has(card.id) && (
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleCardReview(card.id, 'hard')}
                      className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600"
                    >
                      Hard
                    </button>
                    <button
                      onClick={() => handleCardReview(card.id, 'good')}
                      className="flex-1 bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
                    >
                      Good
                    </button>
                    <button
                      onClick={() => handleCardReview(card.id, 'easy')}
                      className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600"
                    >
                      Easy
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const JournalsPage = () => {
    return (
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Journal Entries</h2>
          <button
            onClick={() => setIsNewJournal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <Plus size={20} />
            New
          </button>
        </div>

        {isNewJournal && (
          <div className="bg-white rounded-lg shadow-lg p-4 border border-gray-200">
            <h3 className="font-semibold mb-3">New Journal Entry</h3>
            <textarea
              value={currentJournal}
              onChange={(e) => setCurrentJournal(e.target.value)}
              placeholder="Écrivez en français..."
              className="w-full border border-gray-300 rounded-lg p-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
              spellCheck="false"
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={saveJournal}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsNewJournal(false);
                  setCurrentJournal('');
                }}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {journals.map(journal => (
            <div key={journal.id} className="bg-white rounded-lg shadow p-4 border border-gray-200">
              <p className="text-sm text-gray-500 mb-2">{journal.date}</p>
              <p className="text-gray-800">{journal.content}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const CalendarPage = () => {
    const streak = getStreak();
    const journalDates = new Set(journals.map(j => j.date));
    
    // Generate last 35 days for calendar view
    const days = [];
    for (let i = 34; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        hasEntry: journalDates.has(dateStr),
        day: date.getDate(),
        month: date.toLocaleDateString('en', { month: 'short' })
      });
    }
    
    return (
      <div className="p-6 space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Your Streak Calendar</h2>
        
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-lg p-6 text-white text-center">
          <p className="text-sm opacity-90">Current Streak</p>
          <p className="text-5xl font-bold">{streak}</p>
          <p className="text-sm opacity-90">days in a row! 🔥</p>
        </div>

        <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
          <h3 className="font-semibold mb-4">Last 35 Days</h3>
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, idx) => (
              <div key={idx} className="text-center">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm ${
                  day.hasEntry 
                    ? 'bg-green-500 text-white font-bold' 
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {day.day}
                </div>
                {idx % 7 === 0 && (
                  <p className="text-xs text-gray-400 mt-1">{day.month}</p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span>Journal entry</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-100 rounded"></div>
              <span>No entry</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col">
      <div className="flex-1 overflow-auto pb-20">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'flashcards' && <FlashcardsPage />}
        {currentPage === 'journals' && <JournalsPage />}
        {currentPage === 'calendar' && <CalendarPage />}
      </div>
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto">
        <NavBar />
      </div>
    </div>
  );
}
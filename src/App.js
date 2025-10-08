import React, { useState, memo, useEffect } from 'react';

// Spaced repetition algorithm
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

const NewJournalForm = memo(function NewJournalForm({ currentJournal, setCurrentJournal, saveJournal, cancel }) {
  return (
    <table width="100%" border="2" cellPadding="10" style={{backgroundColor: '#FFFFCC', borderColor: '#0000FF'}}>
      <tr>
        <td>
          <font face="Comic Sans MS" size="4" color="#FF00FF"><b>✎ New Journal Entry ✎</b></font>
          <br/><br/>
          <textarea
            value={currentJournal}
            onChange={(e) => setCurrentJournal(e.target.value)}
            placeholder="Écrivez en français..."
            rows="6"
            cols="50"
            style={{width: '100%', fontFamily: 'Courier New', border: '2px solid #0000FF'}}
            spellCheck="false"
          />
          <br/><br/>
          <button onClick={saveJournal} style={{padding: '8px 20px', backgroundColor: '#00FF00', border: '3px outset', fontFamily: 'Arial Black', cursor: 'pointer', marginRight: '10px'}}>
            💾 SAVE
          </button>
          <button onClick={cancel} style={{padding: '8px 20px', backgroundColor: '#FF6666', border: '3px outset', fontFamily: 'Arial Black', cursor: 'pointer'}}>
            ✖ CANCEL
          </button>
        </td>
      </tr>
    </table>
  );
});

function NavBar({ currentPage, setCurrentPage }) {
  return (
    <center>
      <table border="2" cellPadding="5" style={{backgroundColor: '#CCCCFF', marginTop: '20px'}}>
        <tr>
          <td align="center" style={{cursor: 'pointer', backgroundColor: currentPage === 'home' ? '#FFFF00' : '#CCCCFF'}} onClick={() => setCurrentPage('home')}>
            <font face="Arial Black" size="2">🏠 HOME</font>
          </td>
          <td align="center" style={{cursor: 'pointer', backgroundColor: currentPage === 'flashcards' ? '#FFFF00' : '#CCCCFF'}} onClick={() => setCurrentPage('flashcards')}>
            <font face="Arial Black" size="2">📚 FLASHCARDS</font>
          </td>
          <td align="center" style={{cursor: 'pointer', backgroundColor: currentPage === 'journals' ? '#FFFF00' : '#CCCCFF'}} onClick={() => setCurrentPage('journals')}>
            <font face="Arial Black" size="2">📝 JOURNALS</font>
          </td>
          <td align="center" style={{cursor: 'pointer', backgroundColor: currentPage === 'calendar' ? '#FFFF00' : '#CCCCFF'}} onClick={() => setCurrentPage('calendar')}>
            <font face="Arial Black" size="2">📅 CALENDAR</font>
          </td>
        </tr>
      </table>
    </center>
  );
}

function HomePage({ getDueFlashcards, getStreak, setIsNewJournal, setCurrentPage }) {
  const dueCards = getDueFlashcards();
  const streak = getStreak();
  
  return (
    <div>
      <center>
        <font face="Comic Sans MS" size="7" color="#FF0000">
          <marquee behavior="alternate">✿ Bonjour! ✿</marquee>
        </font>
        <br/>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ctext x='50' y='50' font-size='60' text-anchor='middle' dominant-baseline='middle'%3E🇫🇷%3C/text%3E%3C/svg%3E" alt="French Flag"/>
        <br/><br/>
        
        <table border="3" cellPadding="15" width="400" style={{backgroundColor: '#FF66FF'}}>
          <tr>
            <td align="center">
              <font face="Impact" size="6" color="#FFFF00">
                🔥 {streak} DAY{streak !== 1 ? 'S' : ''} STREAK! 🔥
              </font>
            </td>
          </tr>
        </table>
        
        <br/><br/>
        
        <table border="2" cellPadding="10" width="400" style={{backgroundColor: '#66CCFF'}}>
          <tr>
            <td>
              <font face="Arial" size="4"><b>Flashcards Due Today:</b></font>
              <br/>
              <font face="Arial Black" size="6" color="#FF0000">{dueCards.length}</font>
              <br/><br/>
              <button onClick={() => setCurrentPage('flashcards')} style={{padding: '10px 30px', backgroundColor: '#00FF00', border: '4px outset', fontFamily: 'Arial Black', cursor: 'pointer'}}>
                ➤ REVIEW NOW!
              </button>
            </td>
          </tr>
        </table>
        
        <br/>
        
        <table border="2" cellPadding="10" width="400" style={{backgroundColor: '#FFCC66'}}>
          <tr>
            <td>
              <font face="Arial" size="4"><b>Quick Journal Entry</b></font>
              <br/><br/>
              <button onClick={() => {
                setIsNewJournal(true);
                setCurrentPage('journals');
              }} style={{padding: '10px 30px', backgroundColor: '#FF00FF', color: '#FFFFFF', border: '4px outset', fontFamily: 'Arial Black', cursor: 'pointer'}}>
                ✚ NEW JOURNAL
              </button>
            </td>
          </tr>
        </table>
      </center>
    </div>
  );
}

function FlashcardsPage({ getDueFlashcards, flippedCards, handleCardFlip, handleCardReview, addFlashcard }) {
  const dueCards = getDueFlashcards();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFrench, setNewFrench] = useState('');
  const [newEnglish, setNewEnglish] = useState('');
  
  const currentCard = dueCards[currentCardIndex];

  const handleReview = (quality) => {
    handleCardReview(currentCard.id, quality);
    // Move to next card or stay if this was the last one
    if (currentCardIndex >= dueCards.length - 1) {
      setCurrentCardIndex(0); // Reset to start
    }
    // Don't increment - the card will be removed from dueCards after review
  };

  const handleAddCard = () => {
    if (newFrench.trim() && newEnglish.trim()) {
      addFlashcard(newFrench, newEnglish);
      setNewFrench('');
      setNewEnglish('');
      setShowAddForm(false);
    }
  };

  return (
    <div>
      <center>
        <font face="Impact" size="6" color="#0000FF">
          ★ FLASHCARDS OF THE DAY ★
        </font>
        <br/><br/>
        
        <button onClick={() => setShowAddForm(!showAddForm)} style={{padding: '8px 20px', backgroundColor: '#00FFFF', border: '3px outset', fontFamily: 'Arial Black', cursor: 'pointer', marginBottom: '20px'}}>
          {showAddForm ? '✖ CANCEL' : '✚ ADD NEW CARD'}
        </button>
        
        {showAddForm && (
          <div>
            <table border="2" cellPadding="10" width="500" style={{backgroundColor: '#FFFFCC', marginBottom: '20px'}}>
              <tr>
                <td>
                  <font face="Arial Black" size="3">ADD NEW FLASHCARD</font>
                  <br/><br/>
                  <font face="Arial" size="2">French:</font><br/>
                  <input 
                    type="text" 
                    value={newFrench}
                    onChange={(e) => setNewFrench(e.target.value)}
                    style={{width: '90%', padding: '5px', border: '2px solid #0000FF', fontFamily: 'Arial', fontSize: '14px'}}
                  />
                  <br/><br/>
                  <font face="Arial" size="2">English:</font><br/>
                  <input 
                    type="text" 
                    value={newEnglish}
                    onChange={(e) => setNewEnglish(e.target.value)}
                    style={{width: '90%', padding: '5px', border: '2px solid #0000FF', fontFamily: 'Arial', fontSize: '14px'}}
                  />
                  <br/><br/>
                  <button onClick={handleAddCard} style={{padding: '8px 20px', backgroundColor: '#00FF00', border: '3px outset', fontFamily: 'Arial Black', cursor: 'pointer'}}>
                    💾 SAVE CARD
                  </button>
                </td>
              </tr>
            </table>
          </div>
        )}
        
        {dueCards.length === 0 ? (
          <table border="3" cellPadding="20" style={{backgroundColor: '#00FF00'}}>
            <tr>
              <td>
                <font face="Comic Sans MS" size="5" color="#FF00FF">
                  🎉 ALL DONE FOR TODAY! 🎉
                </font>
              </td>
            </tr>
          </table>
        ) : currentCard ? (
          <div>
            <font face="Arial Black" size="3">
              Card {currentCardIndex + 1} of {dueCards.length}
            </font>
            <br/><br/>
            <table border="3" cellPadding="15" width="500" style={{backgroundColor: '#FFCCFF'}}>
              <tr>
                <td align="center" onClick={() => handleCardFlip(currentCard.id)} style={{cursor: 'pointer', minHeight: '150px'}}>
                  {!flippedCards.has(currentCard.id) ? (
                    <div>
                      <font face="Arial" size="2" color="#666666">FRENCH:</font>
                      <br/>
                      <font face="Courier New" size="6" color="#000000"><b>{currentCard.french}</b></font>
                      <br/><br/>
                      <font face="Arial" size="2" color="#FF0000"><i>(click to reveal)</i></font>
                    </div>
                  ) : (
                    <div>
                      <font face="Arial" size="2" color="#666666">ENGLISH:</font>
                      <br/>
                      <font face="Courier New" size="6" color="#0000FF"><b>{currentCard.english}</b></font>
                    </div>
                  )}
                </td>
              </tr>
              {flippedCards.has(currentCard.id) && (
                <tr>
                  <td align="center">
                    <button onClick={() => handleReview('hard')} style={{padding: '8px 15px', backgroundColor: '#FF0000', color: '#FFFFFF', border: '3px outset', fontFamily: 'Arial', cursor: 'pointer', margin: '5px'}}>
                      HARD
                    </button>
                    <button onClick={() => handleReview('good')} style={{padding: '8px 15px', backgroundColor: '#FFFF00', border: '3px outset', fontFamily: 'Arial', cursor: 'pointer', margin: '5px'}}>
                      GOOD
                    </button>
                    <button onClick={() => handleReview('easy')} style={{padding: '8px 15px', backgroundColor: '#00FF00', border: '3px outset', fontFamily: 'Arial', cursor: 'pointer', margin: '5px'}}>
                      EASY
                    </button>
                  </td>
                </tr>
              )}
            </table>
          </div>
        ) : null}
      </center>
    </div>
  );
}

function JournalsPage({ isNewJournal, setIsNewJournal, currentJournal, setCurrentJournal, saveJournal, journals }) {
  return (
    <div>
      <center>
        <font face="Impact" size="6" color="#FF00FF">
          ✎ MY JOURNAL ENTRIES ✎
        </font>
        <br/><br/>
        <button onClick={() => setIsNewJournal(true)} style={{padding: '10px 20px', backgroundColor: '#00FFFF', border: '4px outset', fontFamily: 'Arial Black', cursor: 'pointer'}}>
          ✚ NEW JOURNAL
        </button>
        <br/><br/>
      </center>

      {isNewJournal && (
        <center>
          <NewJournalForm
            currentJournal={currentJournal}
            setCurrentJournal={setCurrentJournal}
            saveJournal={saveJournal}
            cancel={() => {
              setIsNewJournal(false);
              setCurrentJournal('');
            }}
          />
          <br/>
        </center>
      )}

      <center>
        {journals.map(journal => (
          <table key={journal.id} border="2" cellPadding="10" width="500" style={{backgroundColor: '#CCFFCC', marginBottom: '15px'}}>
            <tr>
              <td>
                <font face="Courier New" size="2" color="#666666">
                  <b>📅 {journal.date}</b>
                </font>
                <hr style={{border: '1px dashed #000000'}}/>
                <font face="Arial" size="3">
                  {journal.content}
                </font>
              </td>
            </tr>
          </table>
        ))}
      </center>
    </div>
  );
}

function CalendarPage({ getStreak, journals }) {
  const streak = getStreak();
  const journalDates = new Set(journals.map(j => j.date));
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
    <div>
      <center>
        <font face="Impact" size="6" color="#FF6600">
          ★ YOUR STREAK CALENDAR ★
        </font>
        <br/><br/>
        
        <table border="5" cellPadding="20" style={{backgroundColor: '#FF0000'}}>
          <tr>
            <td align="center">
              <font face="Arial Black" size="2" color="#FFFFFF">CURRENT STREAK</font>
              <br/>
              <font face="Impact" size="7" color="#FFFF00">{streak}</font>
              <br/>
              <font face="Arial Black" size="2" color="#FFFFFF">DAYS IN A ROW! 🔥</font>
            </td>
          </tr>
        </table>
        
        <br/><br/>
        
        <table border="3" cellPadding="10" style={{backgroundColor: '#FFFFFF'}}>
          <tr>
            <td>
              <font face="Arial Black" size="3">📅 LAST 35 DAYS</font>
              <br/><br/>
              <table cellPadding="5" cellSpacing="5">
                <tr>
                  {days.slice(0, 7).map((day, i) => (
                    <td key={i} align="center" style={{
                      width: '40px',
                      height: '40px',
                      border: '2px solid #000000',
                      backgroundColor: day.hasEntry ? '#00FF00' : '#CCCCCC',
                      fontFamily: 'Arial Black',
                      fontSize: '14px'
                    }}>
                      {day.day}
                    </td>
                  ))}
                </tr>
                <tr>
                  {days.slice(7, 14).map((day, i) => (
                    <td key={i} align="center" style={{
                      width: '40px',
                      height: '40px',
                      border: '2px solid #000000',
                      backgroundColor: day.hasEntry ? '#00FF00' : '#CCCCCC',
                      fontFamily: 'Arial Black',
                      fontSize: '14px'
                    }}>
                      {day.day}
                    </td>
                  ))}
                </tr>
                <tr>
                  {days.slice(14, 21).map((day, i) => (
                    <td key={i} align="center" style={{
                      width: '40px',
                      height: '40px',
                      border: '2px solid #000000',
                      backgroundColor: day.hasEntry ? '#00FF00' : '#CCCCCC',
                      fontFamily: 'Arial Black',
                      fontSize: '14px'
                    }}>
                      {day.day}
                    </td>
                  ))}
                </tr>
                <tr>
                  {days.slice(21, 28).map((day, i) => (
                    <td key={i} align="center" style={{
                      width: '40px',
                      height: '40px',
                      border: '2px solid #000000',
                      backgroundColor: day.hasEntry ? '#00FF00' : '#CCCCCC',
                      fontFamily: 'Arial Black',
                      fontSize: '14px'
                    }}>
                      {day.day}
                    </td>
                  ))}
                </tr>
                <tr>
                  {days.slice(28, 35).map((day, i) => (
                    <td key={i} align="center" style={{
                      width: '40px',
                      height: '40px',
                      border: '2px solid #000000',
                      backgroundColor: day.hasEntry ? '#00FF00' : '#CCCCCC',
                      fontFamily: 'Arial Black',
                      fontSize: '14px'
                    }}>
                      {day.day}
                    </td>
                  ))}
                </tr>
              </table>
              <br/>
              <table>
                <tr>
                  <td style={{width: '20px', height: '20px', backgroundColor: '#00FF00', border: '2px solid #000000'}}></td>
                  <td><font face="Arial" size="2"> = Journal Entry</font></td>
                  <td style={{width: '20px'}}></td>
                  <td style={{width: '20px', height: '20px', backgroundColor: '#CCCCCC', border: '2px solid #000000'}}></td>
                  <td><font face="Arial" size="2"> = No Entry</font></td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </center>
    </div>
  );
}

export default function FrenchLearningApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [flashcards, setFlashcards] = useState(() => {
    const saved = localStorage.getItem('flashcards');
    return saved ? JSON.parse(saved) : initialFlashcards;
  });
  const [journals, setJournals] = useState(() => {
    const saved = localStorage.getItem('journals');
    return saved ? JSON.parse(saved) : [
      { id: 1, date: '2025-10-03', content: "Aujourd'hui, j'ai appris des nouveaux mots. C'était intéressant!" },
      { id: 2, date: '2025-10-04', content: "Je pratique le français chaque jour. C'est difficile mais amusant." },
    ];
  });
  const [flippedCards, setFlippedCards] = useState(new Set());
  const [currentJournal, setCurrentJournal] = useState('');
  const [isNewJournal, setIsNewJournal] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  useEffect(() => {
    localStorage.setItem('journals', JSON.stringify(journals));
  }, [journals]);

  const getDueFlashcards = () => flashcards.filter(c => c.nextReview <= today);
  const getStreak = () => {
    if (!journals.length) return 0;
    const sortedDates = [...new Set(journals.map(j => j.date))].sort().reverse();
    let streak = 0;
    let checkDate = new Date(today);
    for (let d of sortedDates) {
      const diff = Math.floor((checkDate - new Date(d)) / (1000 * 60 * 60 * 24));
      if (diff === streak) streak++;
      else if (diff > streak) break;
    }
    return streak;
  };

  const handleCardFlip = (id) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  const handleCardReview = (id, quality) => {
    setFlashcards(prev => prev.map(card => {
      if (card.id !== id) return card;
      let { ease, interval } = card;
      if (quality === 'hard') {
        ease = Math.max(1.3, ease - 0.2);
        interval = Math.max(1, Math.floor(interval * 0.5));
      } else if (quality === 'good') {
        interval = Math.ceil(interval * ease);
      } else if (quality === 'easy') {
        ease += 0.15;
        interval = Math.ceil(interval * ease * 1.3);
      }
      return { ...card, ease, interval, nextReview: calculateNextReview(ease, interval) };
    }));
    setFlippedCards(prev => {
      const s = new Set(prev);
      s.delete(id);
      return s;
    });
  };

  const addFlashcard = (french, english) => {
    const newCard = {
      id: Date.now(),
      french,
      english,
      ease: 2.5,
      interval: 1,
      nextReview: today
    };
    setFlashcards(prev => [...prev, newCard]);
  };

  const saveJournal = () => {
    if (currentJournal.trim()) {
      const newJournal = { id: Date.now(), date: today, content: currentJournal };
      setJournals(prev => [newJournal, ...prev]);
      setCurrentJournal('');
      setIsNewJournal(false);
      setCurrentPage('journals');
    }
  };

  return (
    <div style={{backgroundColor: '#FFCCFF', minHeight: '100vh', padding: '20px', fontFamily: 'Arial'}}>
      <center>
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='20'%3E%3Crect width='100%25' height='20' fill='%23FF00FF'/%3E%3C/svg%3E" alt="line" width="100%" height="20"/>
      </center>
      
      {currentPage === 'home' && (
        <HomePage
          getDueFlashcards={getDueFlashcards}
          getStreak={getStreak}
          setIsNewJournal={setIsNewJournal}
          setCurrentPage={setCurrentPage}
        />
      )}
      {currentPage === 'flashcards' && (
        <FlashcardsPage
          getDueFlashcards={getDueFlashcards}
          flippedCards={flippedCards}
          handleCardFlip={handleCardFlip}
          handleCardReview={handleCardReview}
        />
      )}
      {currentPage === 'journals' && (
        <JournalsPage
          isNewJournal={isNewJournal}
          setIsNewJournal={setIsNewJournal}
          currentJournal={currentJournal}
          setCurrentJournal={setCurrentJournal}
          saveJournal={saveJournal}
          journals={journals}
        />
      )}
      {currentPage === 'calendar' && (
        <CalendarPage getStreak={getStreak} journals={journals} />
      )}
      
      <br/><br/>
      <NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <br/>
      <center>
        <font face="Comic Sans MS" size="2" color="#0000FF">
          <marquee>⭐ Keep learning French! ⭐ Vous êtes incroyable! ⭐</marquee>
        </font>
      </center>
    </div>
  );
}
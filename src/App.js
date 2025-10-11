import React, { useState, useEffect } from 'react';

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

function NavBar({ currentPage, setCurrentPage, isDark, setIsDark }) {
  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'flashcards', label: 'Flashcards' },
    { key: 'all-cards', label: 'All Cards' },
    { key: 'journals', label: 'Journals' },
    { key: 'calendar', label: 'Calendar' },
  ];

  return (
    <div style={{backgroundColor: isDark ? '#1a1a1a' : '#ffffff', borderBottom: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, padding: '0 20px'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{display: 'flex', gap: '30px', flex: 1}}>
          <div style={{fontSize: '24px', fontWeight: '700', color: '#ff6b6b', padding: '16px 0'}}>
            Parlez-Vous? 🇫🇷
          </div>
          <div style={{display: 'flex', gap: '20px'}}>
            {navItems.map(item => (
              <button key={item.key} onClick={() => setCurrentPage(item.key)} style={{backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: currentPage === item.key ? '600' : '500', color: currentPage === item.key ? '#ff6b6b' : (isDark ? '#ccc' : '#666'), padding: '16px 0', borderBottom: currentPage === item.key ? '2px solid #ff6b6b' : 'none', transition: 'all 0.2s'}}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => setIsDark(!isDark)} style={{backgroundColor: isDark ? '#ff6b6b' : '#f0f0f0', border: 'none', borderRadius: '8px', padding: '8px 12px', cursor: 'pointer', fontSize: '18px'}}>
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
    </div>
  );
}

function HomePage({ getDueFlashcards, getStreak, setIsNewJournal, setCurrentPage, isDark }) {
  const dueCards = getDueFlashcards();
  const streak = getStreak();
  
  return (
    <div style={{padding: '40px 20px'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto'}}>
        <div style={{marginBottom: '60px'}}>
          <h1 style={{fontSize: '48px', fontWeight: '700', margin: '0 0 4px 0', color: isDark ? '#fff' : '#000'}}>Welcome back!</h1>
          <h2 style={{fontSize: '28px', fontWeight: '600', margin: '0 0 20px 0', color: '#667eea'}}>Bienvenue!</h2>
          <p style={{fontSize: '18px', color: isDark ? '#aaa' : '#666', margin: '0'}}>Keep learning and building your streak</p>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px'}}>
          <div style={{backgroundColor: '#667eea', borderRadius: '16px', padding: '32px', color: 'white'}}>
            <p style={{margin: '0 0 8px 0', fontSize: '14px', opacity: 0.9}}>Current Streak</p>
            <p style={{margin: '0', fontSize: '48px', fontWeight: '700'}}>{streak}</p>
            <p style={{margin: '8px 0 0 0', fontSize: '14px', opacity: 0.9}}>day{streak !== 1 ? 's' : ''} in a row</p>
          </div>

          <div style={{backgroundColor: isDark ? '#262626' : '#f8f8f8', borderRadius: '16px', padding: '32px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`}}>
            <p style={{margin: '0 0 8px 0', fontSize: '14px', color: isDark ? '#aaa' : '#666'}}>Flashcards Due Today</p>
            <p style={{margin: '0', fontSize: '48px', fontWeight: '700', color: '#ff6b6b'}}>{dueCards.length}</p>
            <button onClick={() => setCurrentPage('flashcards')} style={{marginTop: '16px', width: '100%', padding: '12px', backgroundColor: '#ff6b6b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
              Review Now
            </button>
          </div>

          <div style={{backgroundColor: isDark ? '#262626' : '#f8f8f8', borderRadius: '16px', padding: '32px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`}}>
            <p style={{margin: '0 0 8px 0', fontSize: '14px', color: isDark ? '#aaa' : '#666'}}>New Journal Entry</p>
            <p style={{margin: '0 0 16px 0', fontSize: '24px', fontWeight: '700', color: isDark ? '#fff' : '#000'}}>Write in French</p>
            <button onClick={() => {setIsNewJournal(true); setCurrentPage('journals');}} style={{width: '100%', padding: '12px', backgroundColor: '#667eea', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
              New Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FlashcardsPage({ getDueFlashcards, handleCardReview, addFlashcard, isDark }) {
  const dueCards = getDueFlashcards();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newFrench, setNewFrench] = useState('');
  const [newEnglish, setNewEnglish] = useState('');
  const [cardMode, setCardMode] = useState('both');
  const [localFlipped, setLocalFlipped] = useState(false);
  
  const currentCard = dueCards[currentCardIndex];

  const handleReview = (quality) => {
    handleCardReview(currentCard.id, quality);
    setLocalFlipped(false);
    if (currentCardIndex >= dueCards.length - 1) {
      setCurrentCardIndex(0);
    }
  };

  const nextCard = () => {
    if (currentCardIndex < dueCards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
      setLocalFlipped(false);
    }
  };

  const prevCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
      setLocalFlipped(false);
    }
  };

  const handleAddCard = () => {
    if (newFrench.trim() && newEnglish.trim()) {
      addFlashcard(newFrench, newEnglish);
      setNewFrench('');
      setNewEnglish('');
      setShowAddForm(false);
    }
  };

  const getDisplaySide = () => {
    if (cardMode === 'french') return 'french';
    if (cardMode === 'english') return 'english';
    return !localFlipped ? 'french' : 'english';
  };

  const handleCardClick = () => {
    if (cardMode === 'both') {
      setLocalFlipped(!localFlipped);
    }
  };

  return (
    <div style={{padding: '40px 20px', backgroundColor: isDark ? '#0f0f0f' : '#f9f9f9', minHeight: '100vh'}}>
      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
          <h2 style={{fontSize: '32px', fontWeight: '700', margin: '0', color: isDark ? '#fff' : '#000'}}>Flashcards</h2>
          <div style={{display: 'flex', gap: '12px'}}>
            {['both', 'french', 'english'].map(mode => (
              <button key={mode} onClick={() => setCardMode(mode)} style={{padding: '8px 16px', backgroundColor: cardMode === mode ? '#667eea' : (isDark ? '#262626' : '#e5e5e5'), color: cardMode === mode ? 'white' : (isDark ? '#fff' : '#000'), border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', textTransform: 'capitalize'}}>
                {mode === 'both' ? 'Both' : mode === 'french' ? 'French' : 'English'}
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => setShowAddForm(!showAddForm)} style={{marginBottom: '24px', padding: '12px 20px', backgroundColor: isDark ? '#262626' : '#f0f0f0', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>
          {showAddForm ? 'Cancel' : '+ Add New Card'}
        </button>

        {showAddForm && (
          <div style={{backgroundColor: isDark ? '#262626' : '#f8f8f8', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`}}>
            <h3 style={{margin: '0 0 20px 0', fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>Add New Flashcard</h3>
            <div style={{marginBottom: '16px'}}>
              <label style={{display: 'block', fontSize: '13px', fontWeight: '600', color: isDark ? '#aaa' : '#666', marginBottom: '8px'}}>French</label>
              <input type="text" value={newFrench} onChange={(e) => setNewFrench(e.target.value)} placeholder="e.g., Au revoir" style={{width: '100%', padding: '12px', border: `2px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '8px', boxSizing: 'border-box', backgroundColor: isDark ? '#1a1a1a' : '#fff', color: isDark ? '#fff' : '#000'}}/>
            </div>
            <div style={{marginBottom: '16px'}}>
              <label style={{display: 'block', fontSize: '13px', fontWeight: '600', color: isDark ? '#aaa' : '#666', marginBottom: '8px'}}>English</label>
              <input type="text" value={newEnglish} onChange={(e) => setNewEnglish(e.target.value)} placeholder="e.g., Goodbye" style={{width: '100%', padding: '12px', border: `2px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '8px', boxSizing: 'border-box', backgroundColor: isDark ? '#1a1a1a' : '#fff', color: isDark ? '#fff' : '#000'}}/>
            </div>
            <button onClick={handleAddCard} style={{width: '100%', padding: '12px', backgroundColor: '#667eea', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
              Save Card
            </button>
          </div>
        )}

        {dueCards.length === 0 ? (
          <div style={{backgroundColor: isDark ? '#262626' : '#f8f8f8', padding: '60px 32px', borderRadius: '12px', textAlign: 'center', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`}}>
            <p style={{margin: '0', fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>All done for today!</p>
            <p style={{margin: '8px 0 0 0', fontSize: '14px', color: isDark ? '#aaa' : '#666'}}>Come back tomorrow for more</p>
          </div>
        ) : currentCard ? (
          <div>
            <p style={{fontSize: '14px', color: isDark ? '#aaa' : '#666', marginBottom: '16px'}}>Card {currentCardIndex + 1} of {dueCards.length}</p>
            
            <div style={{display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '24px'}}>
              <button onClick={prevCard} disabled={currentCardIndex === 0} style={{padding: '12px 16px', backgroundColor: currentCardIndex > 0 ? '#ff6b6b' : 'transparent', color: 'white', border: 'none', borderRadius: '8px', cursor: currentCardIndex > 0 ? 'pointer' : 'default', fontSize: '20px', opacity: currentCardIndex > 0 ? 1 : 0, minWidth: '48px'}}>
                ←
              </button>

              <div onClick={handleCardClick} style={{flex: 1, backgroundColor: isDark ? '#262626' : '#fff', border: `2px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '16px', padding: '60px 32px', textAlign: 'center', cursor: 'pointer', minHeight: '240px', display: 'flex', flexDirection: 'column', justifyContent: 'center', transition: 'all 0.2s'}}>
                <p style={{margin: '0 0 12px 0', fontSize: '13px', color: isDark ? '#aaa' : '#999', textTransform: 'uppercase', letterSpacing: '1px'}}>
                  {getDisplaySide() === 'french' ? 'French' : 'English'}
                </p>
                <p style={{margin: '0', fontSize: '36px', fontWeight: '700', color: isDark ? '#fff' : '#000'}}>
                  {getDisplaySide() === 'french' ? currentCard.french : currentCard.english}
                </p>
                {cardMode === 'both' && !localFlipped && (
                  <p style={{margin: '16px 0 0 0', fontSize: '12px', color: isDark ? '#666' : '#ccc'}}>tap to reveal</p>
                )}
              </div>

              <button onClick={nextCard} disabled={currentCardIndex >= dueCards.length - 1} style={{padding: '12px 16px', backgroundColor: currentCardIndex < dueCards.length - 1 ? '#ff6b6b' : 'transparent', color: 'white', border: 'none', borderRadius: '8px', cursor: currentCardIndex < dueCards.length - 1 ? 'pointer' : 'default', fontSize: '20px', opacity: currentCardIndex < dueCards.length - 1 ? 1 : 0, minWidth: '48px'}}>
                →
              </button>
            </div>

            {(cardMode === 'both' && localFlipped) || cardMode !== 'both' ? (
              <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px'}}>
                <button onClick={() => handleReview('hard')} style={{padding: '12px', backgroundColor: '#ffebee', color: '#c62828', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
                  Hard
                </button>
                <button onClick={() => handleReview('good')} style={{padding: '12px', backgroundColor: '#fff3e0', color: '#e65100', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
                  Good
                </button>
                <button onClick={() => handleReview('easy')} style={{padding: '12px', backgroundColor: '#e8f5e9', color: '#2e7d32', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
                  Easy
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function AllCardsPage({ flashcards, isDark }) {
  const [selectedCard, setSelectedCard] = useState(null);

  const getNextReviewText = (nextReview) => {
    const reviewDate = new Date(nextReview);
    const today = new Date();
    const diffTime = reviewDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Review today';
    if (diffDays === 0) return 'Review today';
    if (diffDays === 1) return 'Review tomorrow';
    return `Review in ${diffDays} days`;
  };

  return (
    <div style={{padding: '40px 20px', backgroundColor: isDark ? '#0f0f0f' : '#f9f9f9', minHeight: '100vh'}}>
      <div style={{maxWidth: '1000px', margin: '0 auto'}}>
        <h2 style={{fontSize: '32px', fontWeight: '700', margin: '0 0 32px 0', color: isDark ? '#fff' : '#000'}}>All Flashcards</h2>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px'}}>
          {flashcards.map(card => (
            <div key={card.id} onClick={() => setSelectedCard(card)} style={{backgroundColor: isDark ? '#262626' : '#fff', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '12px', padding: '20px', cursor: 'pointer', transition: 'all 0.2s'}} onMouseEnter={(e) => e.currentTarget.style.boxShadow = isDark ? '0 4px 12px rgba(102, 126, 234, 0.2)' : '0 4px 12px rgba(102, 126, 234, 0.1)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}>
              <p style={{margin: '0 0 12px 0', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>French</p>
              <p style={{margin: '0 0 20px 0', fontSize: '20px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>{card.french}</p>
              <p style={{margin: '0 0 8px 0', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>English</p>
              <p style={{margin: '0 0 16px 0', fontSize: '18px', color: '#ff6b6b'}}>{card.english}</p>
              <p style={{margin: '0', fontSize: '12px', color: '#667eea', fontWeight: '600'}}>{getNextReviewText(card.nextReview)}</p>
            </div>
          ))}
        </div>

        {selectedCard && (
          <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
            <div style={{backgroundColor: isDark ? '#262626' : '#fff', borderRadius: '16px', padding: '32px', maxWidth: '400px', width: '90%'}}>
              <h3 style={{margin: '0 0 24px 0', fontSize: '22px', fontWeight: '700', color: isDark ? '#fff' : '#000'}}>Card Progress</h3>
              
              <div style={{marginBottom: '24px'}}>
                <p style={{margin: '0 0 8px 0', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>French</p>
                <p style={{margin: '0 0 16px 0', fontSize: '24px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>{selectedCard.french}</p>
                <p style={{margin: '0 0 8px 0', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>English</p>
                <p style={{margin: '0', fontSize: '20px', color: '#ff6b6b'}}>{selectedCard.english}</p>
              </div>

              <div style={{backgroundColor: isDark ? '#1a1a1a' : '#f8f8f8', padding: '16px', borderRadius: '8px', marginBottom: '24px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`}}>
                <div style={{marginBottom: '12px'}}>
                  <p style={{margin: '0 0 4px 0', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>Next Review</p>
                  <p style={{margin: '0', fontSize: '18px', fontWeight: '600', color: '#667eea'}}>{getNextReviewText(selectedCard.nextReview)}</p>
                </div>
                <div style={{marginBottom: '12px'}}>
                  <p style={{margin: '0 0 4px 0', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>Current Ease Factor</p>
                  <p style={{margin: '0', fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>{selectedCard.ease.toFixed(2)}</p>
                </div>
                <div>
                  <p style={{margin: '0 0 4px 0', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>Review Interval</p>
                  <p style={{margin: '0', fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>{selectedCard.interval} day{selectedCard.interval !== 1 ? 's' : ''}</p>
                </div>
              </div>

              <button onClick={() => setSelectedCard(null)} style={{width: '100%', padding: '12px', backgroundColor: '#667eea', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function JournalsPage({ isNewJournal, setIsNewJournal, currentJournal, setCurrentJournal, saveJournal, journals, isDark, deleteJournal, deletedJournals, restoreJournal }) {
  const [showCount, setShowCount] = useState(6);
  const [showDeleted, setShowDeleted] = useState(false);

  return (
    <div style={{padding: '40px 20px', backgroundColor: isDark ? '#0f0f0f' : '#f9f9f9', minHeight: '100vh'}}>
      <div style={{maxWidth: '700px', margin: '0 auto'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
          <h2 style={{fontSize: '32px', fontWeight: '700', margin: '0', color: isDark ? '#fff' : '#000'}}>Journal Entries</h2>
          <button onClick={() => setIsNewJournal(true)} style={{padding: '10px 18px', backgroundColor: '#ff6b6b', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
            + New
          </button>
        </div>

        {isNewJournal && (
          <div style={{backgroundColor: isDark ? '#262626' : '#f8f8f8', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`}}>
            <h3 style={{margin: '0 0 20px 0', fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>New Journal Entry</h3>
            <textarea value={currentJournal} onChange={(e) => setCurrentJournal(e.target.value)} placeholder="Write in French..." rows="6" style={{width: '100%', padding: '12px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '8px', boxSizing: 'border-box', backgroundColor: isDark ? '#1a1a1a' : '#fff', color: isDark ? '#fff' : '#000', fontFamily: 'system-ui, -apple-system, sans-serif', fontSize: '14px', resize: 'vertical'}} spellCheck="false"/>
            <div style={{display: 'flex', gap: '12px', marginTop: '16px'}}>
              <button onClick={saveJournal} style={{flex: 1, padding: '12px', backgroundColor: '#667eea', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
                Save
              </button>
              <button onClick={() => {setIsNewJournal(false); setCurrentJournal('');}} style={{flex: 1, padding: '12px', backgroundColor: isDark ? '#262626' : '#e5e5e5', color: isDark ? '#fff' : '#000', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600'}}>
                Cancel
              </button>
            </div>
          </div>
        )}

        <div>
          {journals.slice(0, showCount).map(journal => {
            const maxChars = 200;
            const isTruncated = journal.content.length > maxChars;
            const displayContent = isTruncated ? journal.content.substring(0, maxChars) + '...' : journal.content;
            
            return (
              <div key={journal.id} style={{backgroundColor: isDark ? '#262626' : '#fff', padding: '20px', marginBottom: '16px', borderRadius: '12px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                <div style={{flex: 1}}>
                  <p style={{margin: '0 0 12px 0', fontSize: '13px', color: isDark ? '#aaa' : '#999'}}>{journal.date}</p>
                  <p style={{margin: '0', fontSize: '15px', color: isDark ? '#fff' : '#000', lineHeight: '1.6'}}>{displayContent}</p>
                  {isTruncated && <p style={{margin: '12px 0 0 0', fontSize: '13px', color: '#667eea', fontWeight: '600', cursor: 'pointer'}}>see more...</p>}
                </div>
                <button onClick={() => deleteJournal(journal.id)} style={{marginLeft: '12px', padding: '8px 12px', backgroundColor: '#ffebee', color: '#c62828', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap'}}>
                  Delete
                </button>
              </div>
            );
          })}
        </div>

        {showCount < journals.length && (
          <button onClick={() => setShowCount(prev => prev + 6)} style={{width: '100%', padding: '12px', backgroundColor: isDark ? '#262626' : '#f0f0f0', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>
            See More
          </button>
        )}

        {deletedJournals.length > 0 && (
          <div style={{marginTop: '40px'}}>
            <button onClick={() => setShowDeleted(!showDeleted)} style={{width: '100%', padding: '12px', backgroundColor: isDark ? '#262626' : '#f0f0f0', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>
              {showDeleted ? 'Hide' : 'Show'} Recently Deleted ({deletedJournals.length})
            </button>

            {showDeleted && (
              <div style={{marginTop: '16px'}}>
                {deletedJournals.map(journal => (
                  <div key={journal.id} style={{backgroundColor: isDark ? '#2a2a2a' : '#fafafa', padding: '16px', marginBottom: '12px', borderRadius: '12px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', opacity: 0.7}}>
                    <div style={{flex: 1}}>
                      <p style={{margin: '0 0 8px 0', fontSize: '13px', color: isDark ? '#aaa' : '#999'}}>{journal.date}</p>
                      <p style={{margin: '0 0 8px 0', fontSize: '14px', color: isDark ? '#fff' : '#000', lineHeight: '1.5'}}>{journal.content.substring(0, 150)}{journal.content.length > 150 ? '...' : ''}</p>
                      <p style={{margin: '0', fontSize: '12px', color: '#999'}}>Expires in {Math.max(0, Math.ceil((30 - Math.floor((Date.now() - journal.deletedAt) / (1000 * 60 * 60 * 24)))))} days</p>
                    </div>
                    <button onClick={() => restoreJournal(journal.id)} style={{marginLeft: '12px', padding: '8px 12px', backgroundColor: '#e8f5e9', color: '#2e7d32', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap'}}>
                      Restore
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function CalendarPage({ getStreak, journals, isDark }) {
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
    <div style={{padding: '40px 20px', backgroundColor: isDark ? '#0f0f0f' : '#f9f9f9', minHeight: '100vh'}}>
      <div style={{maxWidth: '700px', margin: '0 auto'}}>
        <h2 style={{fontSize: '32px', fontWeight: '700', margin: '0 0 32px 0', color: isDark ? '#fff' : '#000'}}>Your Streak</h2>

        <div style={{backgroundColor: '#ff6b6b', borderRadius: '16px', padding: '40px', color: 'white', textAlign: 'center', marginBottom: '40px'}}>
          <p style={{margin: '0 0 12px 0', fontSize: '14px', opacity: 0.9}}>Current Streak</p>
          <p style={{margin: '0', fontSize: '56px', fontWeight: '700'}}>{streak}</p>
          <p style={{margin: '12px 0 0 0', fontSize: '14px', opacity: 0.9}}>day{streak !== 1 ? 's' : ''} in a row</p>
        </div>

        <div style={{backgroundColor: isDark ? '#262626' : '#fff', padding: '32px', borderRadius: '16px', border: `1px solid ${isDark ? '#333' : '#e5e5e5'}`}}>
          <h3 style={{margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600', color: isDark ? '#fff' : '#000'}}>Last 35 Days</h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginBottom: '24px'}}>
            {days.map((day, i) => (
              <div key={i} style={{aspectRatio: '1', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '600', backgroundColor: day.hasEntry ? '#ff6b6b' : (isDark ? '#1a1a1a' : '#f0f0f0'), color: day.hasEntry ? 'white' : (isDark ? '#666' : '#bbb')}}>
                {day.day}
              </div>
            ))}
          </div>
          <div style={{display: 'flex', gap: '16px', fontSize: '13px', color: isDark ? '#aaa' : '#666'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <div style={{width: '16px', height: '16px', backgroundColor: '#ff6b6b', borderRadius: '4px'}}></div>
              <span>Journal entry</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <div style={{width: '16px', height: '16px', backgroundColor: isDark ? '#1a1a1a' : '#f0f0f0', borderRadius: '4px'}}></div>
              <span>No entry</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FrenchLearningApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isDark, setIsDark] = useState(false);
  const [flashcards, setFlashcards] = useState(() => {
    const saved = localStorage.getItem('flashcards');
    return saved ? JSON.parse(saved) : initialFlashcards;
  });
  const [journals, setJournals] = useState(() => {
    const saved = localStorage.getItem('journals');
    return saved ? JSON.parse(saved) : [
      { id: 1, date: '2025-10-03', content: "Aujourd'hui, j'ai appris des nouveaux mots. C'était intéressant!" },
      { id: 2, date: '2025-10-04', content: "Je pratique le français chaque jour. C'est difficile mais amusant." },
      { id: 3, date: '2025-10-05', content: "Les conjugaisons sont compliquées, mais je comprends mieux maintenant." },
      { id: 4, date: '2025-10-06', content: "J'ai parlé français avec un ami aujourd'hui. C'était génial!" },
      { id: 5, date: '2025-10-07', content: "Les vocabulaire s'améliore chaque jour. Je suis très motivé!" },
    ];
  });
  const [deletedJournals, setDeletedJournals] = useState(() => {
    const saved = localStorage.getItem('deletedJournals');
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    const now = Date.now();
    return parsed.filter(j => (now - j.deletedAt) < 30 * 24 * 60 * 60 * 1000);
  });
  const [currentJournal, setCurrentJournal] = useState('');
  const [isNewJournal, setIsNewJournal] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  useEffect(() => {
    localStorage.setItem('journals', JSON.stringify(journals));
  }, [journals]);

  useEffect(() => {
    localStorage.setItem('deletedJournals', JSON.stringify(deletedJournals));
  }, [deletedJournals]);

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

  const deleteJournal = (id) => {
    const journal = journals.find(j => j.id === id);
    if (journal) {
      setDeletedJournals(prev => [...prev, { ...journal, deletedAt: Date.now() }]);
      setJournals(prev => prev.filter(j => j.id !== id));
    }
  };

  const restoreJournal = (id) => {
    const journal = deletedJournals.find(j => j.id === id);
    if (journal) {
      const { deletedAt, ...journalData } = journal;
      setJournals(prev => [journalData, ...prev]);
      setDeletedJournals(prev => prev.filter(j => j.id !== id));
    }
  };

  return (
    <div style={{backgroundColor: isDark ? '#0f0f0f' : '#ffffff', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif'}}>
      <NavBar currentPage={currentPage} setCurrentPage={setCurrentPage} isDark={isDark} setIsDark={setIsDark} />
      
      {currentPage === 'home' && <HomePage getDueFlashcards={getDueFlashcards} getStreak={getStreak} setIsNewJournal={setIsNewJournal} setCurrentPage={setCurrentPage} isDark={isDark} />}
      {currentPage === 'flashcards' && <FlashcardsPage getDueFlashcards={getDueFlashcards} handleCardReview={handleCardReview} addFlashcard={addFlashcard} isDark={isDark} />}
      {currentPage === 'all-cards' && <AllCardsPage flashcards={flashcards} isDark={isDark} />}
      {currentPage === 'journals' && <JournalsPage isNewJournal={isNewJournal} setIsNewJournal={setIsNewJournal} currentJournal={currentJournal} setCurrentJournal={setCurrentJournal} saveJournal={saveJournal} journals={journals} isDark={isDark} deleteJournal={deleteJournal} deletedJournals={deletedJournals} restoreJournal={restoreJournal} />}
      {currentPage === 'calendar' && <CalendarPage getStreak={getStreak} journals={journals} isDark={isDark} />}
    </div>
  );
}
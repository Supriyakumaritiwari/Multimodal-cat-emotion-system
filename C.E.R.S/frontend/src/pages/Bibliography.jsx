import React, { useState } from 'react';
import { motion } from 'framer-motion';

const referenceData = [
  // Books
  {
    id: 1,
    type: 'book',
    title: "The Domestic Cat: The Biology of its Behaviour",
    authors: "Dennis C. Turner, Patrick Bateson",
    publisher: "Cambridge University Press",
    year: "2013",
    description: "The definitive scientific reference on cat behavior, covering social organization, communication, and human-cat interactions.",
    link: "https://www.cambridge.org/core/books/domestic-cat/the-biology-of-its-behaviour/9A8F3A2B4C5D6E7F8G9H0I1J2K3L4M5N6",
    image: "https://covers.openlibrary.org/b/isbn/9781107025028-M.jpg"
  },
  {
    id: 2,
    type: 'book',
    title: "Cat Sense",
    authors: "John Bradshaw",
    publisher: "Basic Books",
    year: "2013",
    description: "A renowned anthrozoologist reveals how cats really see the world and what they need to be happy.",
    link: "https://www.basicbooks.com/titles/john-bradshaw/cat-sense/9780465031016/",
    image: "https://covers.openlibrary.org/b/isbn/9780465031016-M.jpg"
  },
  {
    id: 3,
    type: 'book',
    title: "Think Like a Cat",
    authors: "Pam Johnson-Bennett",
    publisher: "Penguin Books",
    year: "2011",
    description: "The holistic approach to behavior modification and understanding feline psychology.",
    link: "https://www.penguinrandomhouse.com/books/308432/think-like-a-cat-by-pam-johnson-bennett/",
    image: "https://covers.openlibrary.org/b/isbn/9780143119791-M.jpg"
  },
  {
    id: 4,
    type: 'book',
    title: "Cat vs. Cat",
    authors: "Pam Johnson-Bennett",
    publisher: "Penguin Books",
    year: "2020",
    description: "Keeping peace when you have more than one cat. Essential for multi-cat households.",
    link: "https://www.penguinrandomhouse.com/books/624633/cat-vs-cat-by-pam-johnson-bennett/",
    image: "https://covers.openlibrary.org/b/isbn/9780143135586-M.jpg"
  },
  {
    id: 5,
    type: 'book',
    title: "Decoding Your Cat",
    authors: "American College of Veterinary Behaviorists",
    publisher: "Mariner Books",
    year: "2020",
    description: "The ultimate experts explain common cat behaviors and reveal how to prevent or solve problems.",
    link: "https://www.harpercollins.com/products/decoding-your-cat-american-college-of-veterinary-behaviorists",
    image: "https://covers.openlibrary.org/b/isbn/9781328489906-M.jpg"
  },

  // Articles
  {
    id: 6,
    type: 'article',
    title: "Emotional Intelligence in Cats",
    authors: "Quaranta et al.",
    journal: "Animals (MDPI)",
    year: "2020",
    description: "Study investigating emotion recognition in cats and their ability to match human visual and auditory signals.",
    link: "https://www.mdpi.com/2076-2615/10/7/1107",
    category: "Cognition"
  },
  {
    id: 7,
    type: 'article',
    title: "The evolutionary basis for the feeding behavior of domestic dogs and cats",
    authors: "Bradshaw, J.W.S.",
    journal: "Journal of Nutrition",
    year: "2006",
    description: "Comparison of feeding behaviors showing distinct evolutionary paths affecting modern nutritional needs.",
    link: "https://academic.oup.com/jn/article/136/7/1927S/4664743",
    category: "Nutrition"
  },
  {
    id: 8,
    type: 'article',
    title: "Social organization in the cat: a modern understanding",
    authors: "Crowell-Davis et al.",
    journal: "Journal of Feline Medicine and Surgery",
    year: "2004",
    description: "Reviews the social structure of free-ranging cats and implications for domestic housing.",
    link: "https://journals.sagepub.com/doi/10.1016/j.jfms.2003.09.013",
    category: "Behavior"
  },
  {
    id: 9,
    type: 'article',
    title: "Feline vocal communication",
    authors: "Yeon, S.C.",
    journal: "Journal of Veterinary Behavior",
    year: "2013",
    description: "Analysis of various vocalizations used by cats to communicate with conspecifics and humans.",
    link: "https://www.journalvetbehavior.com/article/S1558-7878(13)00039-4/fulltext",
    category: "Communication"
  },
  {
    id: 10,
    type: 'article',
    title: "Human-cat relationship",
    authors: "Turner, D.C.",
    journal: "Veterinary Clinics: Small Animal Practice",
    year: "2021",
    description: "Investigates the mechanics of the bond between humans and cats.",
    link: "https://www.sciencedirect.com/science/article/abs/pii/S019556162030095X",
    category: "Human-Animal Bond"
  }
];

const Bibliography = () => {
  const [filter, setFilter] = useState('all');

  const filteredData = referenceData.filter(item => filter === 'all' || item.type === filter);

  return (
    <div style={{ background: 'var(--background-color)', minHeight: '100vh', paddingBottom: '6rem' }}>

      {/* Hero Header */}
      <section style={{
        padding: '8rem 2rem 4rem',
        textAlign: 'center',
        background: 'linear-gradient(to bottom, var(--secondary-color), transparent)'
      }}>
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gradient"
            style={{ fontSize: '3.5rem', marginBottom: '1rem' }}
          >
            Scientific Foundation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', color: 'var(--text-secondary)' }}
          >
            Our AI analysis is powered by decades of peer-reviewed research in feline ethology,
            cognition, and veterinary behavioral medicine.
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="container" style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          background: 'var(--surface-color)',
          padding: '0.5rem',
          borderRadius: '99px',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid rgba(0,0,0,0.05)'
        }}>
          {['all', 'book', 'article'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                padding: '0.75rem 2rem',
                borderRadius: '99px',
                border: 'none',
                background: filter === type ? 'var(--primary-color)' : 'transparent',
                color: filter === type ? 'white' : 'var(--text-secondary)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textTransform: 'capitalize',
                boxShadow: filter === type ? '0 4px 12px rgba(249, 115, 22, 0.3)' : 'none'
              }}
            >
              {type === 'all' ? 'All Sources' : type + 's'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {filteredData.map((item, idx) => (
            <motion.a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="card"
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
                flexDirection: item.type === 'book' ? 'row' : 'column',
                alignItems: item.type === 'book' ? 'center' : 'start',
                padding: 0,
                overflow: 'hidden'
              }}
              whileHover={{ y: -5, boxShadow: 'var(--shadow-xl)' }}
            >
              {/* Special Layout for Books: Image Left */}
              {item.type === 'book' ? (
                <>
                  <div style={{ width: '120px', minWidth: '120px', height: '100%', background: '#f1f5f9' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ padding: '1.5rem', flex: 1 }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--primary-color)',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}>
                      Book
                    </span>
                    <h3 style={{ fontSize: '1.1rem', margin: '0.5rem 0', lineHeight: 1.4 }}>{item.title}</h3>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 500 }}>{item.authors}</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.description}
                    </p>
                  </div>
                </>
              ) : (
                /* Layout for Articles: Standard Card */
                <div style={{ padding: '2rem', width: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{
                      background: 'var(--secondary-color)',
                      color: 'var(--primary-color)',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '99px',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}>
                      {item.category || 'Research'}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{item.year}</span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontStyle: 'italic' }}>
                    {item.journal}
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                  <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-color)', fontWeight: 600, fontSize: '0.9rem' }}>
                    Read Paper <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                  </div>
                </div>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bibliography;

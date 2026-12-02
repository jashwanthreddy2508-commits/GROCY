import { Link } from 'react-router-dom'

const questions = [
  {
    question: 'How do I create an account?',
    answer: 'Select the sign-up option on the homepage and complete the registration form.',
  },
  {
    question: 'How can I reset my password?',
    answer: 'Choose “Forgot password” on the login page and follow the instructions to reset it.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order ships, we’ll send a tracking number to your email. Use it to follow your delivery.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'You can choose from major credit cards, PayPal, and other secure options at checkout.',
  },
  {
    question: 'How do I contact customer support?',
    answer: 'Send us a note at support@example.com or visit our contact page and we’ll be happy to help.',
  },
]

function Help() {
  return (
    <main className="support-page help-page">
      <header className="support-heading">
        <p className="support-eyebrow">A little help, whenever you need it</p>
        <h1>How can we <em>help?</em></h1>
        <p>Find quick answers to the questions we hear most often.</p>
      </header>

      <section className="faq-list" aria-label="Frequently asked questions">
        {questions.map(({ question, answer }, index) => (
          <article className="faq-card" key={question}>
            <span className="faq-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h2>{question}</h2>
              <p>{answer}</p>
            </div>
          </article>
        ))}
      </section>

      <aside className="support-cta">
        <div>
          <p className="support-eyebrow">Still need a hand?</p>
          <h2>We’re always happy to help.</h2>
        </div>
        <Link className="support-button" to="/contact">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </aside>
    </main>
  )
}

export default Help

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheck } from 'react-icons/fa';

const questions = [
  {
    id: 1,
    text: 'Which subjects do you enjoy the most?',
    options: [
      { id: 'a', text: 'Mathematics and Logic' },
      { id: 'b', text: 'Languages and Literature' },
      { id: 'c', text: 'Arts and Creative subjects' },
      { id: 'd', text: 'Social Sciences and Current Affairs' }
    ]
  },
  {
    id: 2,
    text: 'How do you prefer to solve problems?',
    options: [
      { id: 'a', text: 'Analyzing data and finding patterns' },
      { id: 'b', text: 'Discussing and debating with others' },
      { id: 'c', text: 'Creating innovative solutions' },
      { id: 'd', text: 'Researching and gathering information' }
    ]
  },
  {
    id: 3,
    text: 'What kind of work environment appeals to you?',
    options: [
      { id: 'a', text: 'Corporate office' },
      { id: 'b', text: 'Courtroom or public service' },
      { id: 'c', text: 'Creative studio' },
      { id: 'd', text: 'Research facility' }
    ]
  },
  {
    id: 4,
    text: 'Which skills would you like to develop?',
    options: [
      { id: 'a', text: 'Analytical and strategic thinking' },
      { id: 'b', text: 'Communication and persuasion' },
      { id: 'c', text: 'Design and creativity' },
      { id: 'd', text: 'Research and critical analysis' }
    ]
  },
  {
    id: 5,
    text: 'What are your career goals?',
    options: [
      { id: 'a', text: 'Building successful businesses' },
      { id: 'b', text: 'Making a social impact' },
      { id: 'c', text: 'Creating innovative products' },
      { id: 'd', text: 'Solving complex problems' }
    ]
  }
];

const CareerQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showForm, setShowForm] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: '',
    email: '',
    phone: '',
    class: ''
  });

  const handleAnswer = (questionId: number, optionId: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowForm(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the answers and user info to your backend
    console.log('Quiz answers:', answers);
    console.log('User info:', userInfo);
    // Show success message or redirect
  };

  const progress = ((currentQuestion + (showForm ? 1 : 0)) / (questions.length + 1)) * 100;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Progress Bar */}
      <div className="h-2 bg-gray-200 rounded-full mb-8">
        <motion.div
          className="h-full bg-accent rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="card">
        {!showForm ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-montserrat font-bold text-primary mb-8">
              {questions[currentQuestion].text}
            </h2>

            <div className="space-y-4">
              {questions[currentQuestion].options.map(option => (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(questions[currentQuestion].id, option.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 hover:border-primary hover:shadow-md flex items-center justify-between ${answers[questions[currentQuestion].id] === option.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200'
                    }`}
                >
                  <span>{option.text}</span>
                  {answers[questions[currentQuestion].id] === option.id && (
                    <FaCheck className="text-primary" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-montserrat font-bold text-primary mb-8">
              Get Your Personalized Career Report
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="name">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  value={userInfo.name}
                  onChange={e => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  value={userInfo.email}
                  onChange={e => setUserInfo(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2" htmlFor="phone">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  value={userInfo.phone}
                  onChange={e => setUserInfo(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2" htmlFor="class">
                  Current Class
                </label>
                <select
                  id="class"
                  required
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  value={userInfo.class}
                  onChange={e => setUserInfo(prev => ({ ...prev, class: e.target.value }))}
                >
                  <option value="">Select your class</option>
                  <option value="11">11th</option>
                  <option value="12">12th</option>
                  <option value="graduate">Graduate</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              Get Your Report
              <FaArrowRight />
            </button>
          </motion.form>
        )}
      </div>
    </div>
  );
};

export default CareerQuiz;
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBook, FaCalendar, FaClock, FaGraduationCap } from 'react-icons/fa';

const exams = [
  {
    id: 'clat',
    name: 'CLAT',
    fullName: 'Common Law Admission Test',
    description: 'National level entrance exam for admission to premier law universities.',
    eligibility: '10+2 with minimum 45% marks',
    duration: '2 hours',
    pattern: 'Multiple Choice Questions',
    subjects: ['English', 'Current Affairs', 'Legal Reasoning', 'Logical Reasoning', 'Quantitative Techniques'],
    category: 'law'
  },
  {
    id: 'cuet',
    name: 'CUET',
    fullName: 'Common University Entrance Test',
    description: 'Central universities admission test for various undergraduate programs.',
    eligibility: '10+2 in relevant stream',
    duration: '3 hours 15 minutes',
    pattern: 'Multiple Choice Questions',
    subjects: ['Language', 'Domain Knowledge', 'General Test'],
    category: 'general'
  },
  {
    id: 'ipmat',
    name: 'IPMAT',
    fullName: 'IIM Integrated Program in Management Aptitude Test',
    description: 'Entrance exam for 5-year integrated management program at IIMs.',
    eligibility: '10+2 with minimum 60% marks',
    duration: '2 hours',
    pattern: 'Multiple Choice Questions',
    subjects: ['Quantitative Ability', 'Logical Reasoning', 'Verbal Ability'],
    category: 'management'
  },
  {
    id: 'nift',
    name: 'NIFT',
    fullName: 'National Institute of Fashion Technology',
    description: 'Entrance exam for design and fashion technology programs.',
    eligibility: '10+2 in any stream',
    duration: '3 hours',
    pattern: 'CAT (Creative Ability Test) & GAT (General Ability Test)',
    subjects: ['Design Aptitude', 'General Knowledge', 'Quantitative Ability', 'Communication Ability'],
    category: 'design'
  },
  {
    id: 'cat',
    name: 'CAT',
    fullName: 'Common Admission Test',
    description: 'MBA entrance exam for IIMs and other top business schools.',
    eligibility: 'Graduation with 50% marks',
    duration: '3 hours',
    pattern: 'Multiple Choice Questions',
    subjects: ['VARC', 'DILR', 'Quantitative Ability'],
    category: 'management'
  },
  {
    id: 'imucet',
    name: 'IMU CET',
    fullName: 'Indian Maritime University Common Entrance Test',
    description: 'Entrance exam for maritime courses.',
    eligibility: '10+2 with PCM',
    duration: '3 hours',
    pattern: 'Multiple Choice Questions',
    subjects: ['English', 'Mathematics', 'Physics', 'Chemistry'],
    category: 'specialized'
  }
];

const categories = [
  { id: 'all', name: 'All Exams' },
  { id: 'law', name: 'Law' },
  { id: 'management', name: 'Management' },
  { id: 'design', name: 'Design' },
  { id: 'general', name: 'General' },
  { id: 'specialized', name: 'Specialized' }
];

const Exams = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredExams = selectedCategory === 'all'
    ? exams
    : exams.filter(exam => exam.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="bg-primary text-white py-16 rounded-3xl">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-montserrat font-bold mb-6">
              Entrance Exams We Cover
            </h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Comprehensive preparation for top entrance exams with expert guidance and proven strategies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="container mx-auto px-4">
        <div className="flex flex-wrap gap-4 justify-center">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full transition-colors duration-300 ${selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* Exams Grid */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredExams.map((exam, index) => (
            <motion.div
              key={exam.id}
              className="card hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <h3 className="text-2xl font-montserrat font-bold text-primary mb-2">
                {exam.name}
              </h3>
              <p className="text-accent font-medium mb-4">{exam.fullName}</p>
              <p className="text-gray-600 mb-6">{exam.description}</p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FaGraduationCap className="text-primary" />
                  <span className="text-gray-600">Eligibility: {exam.eligibility}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaClock className="text-primary" />
                  <span className="text-gray-600">Duration: {exam.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaBook className="text-primary" />
                  <span className="text-gray-600">Pattern: {exam.pattern}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h4 className="font-montserrat font-bold text-primary mb-3">Subjects Covered:</h4>
                <div className="flex flex-wrap gap-2">
                  {exam.subjects.map(subject => (
                    <span
                      key={subject}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              <button className="btn-primary w-full mt-6">
                Learn More
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 rounded-3xl">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-montserrat font-bold text-white mb-6">
              Not Sure Which Exam to Choose?
            </h2>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              Take our career discovery quiz or schedule a free counseling session with our experts.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="btn-secondary">
                Take Career Quiz
              </button>
              <button className="btn-secondary bg-white text-primary hover:bg-gray-100">
                Book Free Counseling
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Exams;
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaDownload, FaUserGraduate, FaChalkboardTeacher, FaTrophy } from 'react-icons/fa';

const Home = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const stats = [
    { icon: FaUserGraduate, count: '1000+', label: 'Students Placed' },
    { icon: FaChalkboardTeacher, count: '50+', label: 'Expert Mentors' },
    { icon: FaTrophy, count: '95%', label: 'Success Rate' },
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary to-primary/90 text-white rounded-3xl overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl"
            initial="initial"
            animate="animate"
            variants={fadeIn}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-montserrat font-bold mb-6">
              Confused After 12th?
              <span className="block text-accent mt-2">
                Choose the Right Course & Crack Top Entrance Exams
              </span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-200">
              Get personalized guidance from experts and prepare for your dream career with our comprehensive coaching programs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-secondary">
                Book Free Counseling
              </Link>
              <button className="btn-primary flex items-center gap-2">
                <FaDownload />
                Download Exam Calendar
              </button>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="container mx-auto px-4 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-4 bg-white/10 p-6 rounded-xl backdrop-blur-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * index }}
              >
                <stat.icon className="h-12 w-12 text-accent" />
                <div>
                  <h3 className="text-3xl font-bold font-montserrat">{stat.count}</h3>
                  <p className="text-gray-200">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-montserrat font-bold text-center mb-12">
          Why Choose Career Compass?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Personalized Guidance',
              description: 'Get one-on-one mentoring from experienced counselors tailored to your goals.'
            },
            {
              title: 'Comprehensive Preparation',
              description: 'Access complete study materials, mock tests, and exam strategies.'
            },
            {
              title: 'Track Record of Success',
              description: 'Join our community of successful students who achieved their dream careers.'
            },
            {
              title: 'Expert Faculty',
              description: 'Learn from industry professionals with years of teaching experience.'
            },
            {
              title: 'Regular Mock Tests',
              description: 'Practice with exam-pattern questions and get detailed performance analysis.'
            },
            {
              title: 'Career Development',
              description: 'Build essential skills and confidence for your future career.'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              className="card hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <h3 className="text-xl font-montserrat font-bold mb-3 text-primary">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 rounded-3xl">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-montserrat font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
            Take the first step towards your dream career. Book a free counseling session with our experts.
          </p>
          <Link to="/career-quiz" className="btn-secondary">
            Take Career Discovery Quiz
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
import { motion } from 'framer-motion';
import { FaBook, FaFileAlt, FaPlay, FaDownload } from 'react-icons/fa';

const blogs = [
  {
    id: 1,
    title: 'How to Prepare for CLAT 2024: A Comprehensive Guide',
    excerpt: 'Expert tips and strategies to crack the Common Law Admission Test with high scores.',
    author: 'Dr. Rajesh Kumar',
    date: '2023-09-01',
    readTime: '8 min read',
    category: 'Law'
  },
  {
    id: 2,
    title: 'CUET vs Board Exams: Understanding the Key Differences',
    excerpt: 'A detailed comparison to help students prepare effectively for both examinations.',
    author: 'Prof. Priya Sharma',
    date: '2023-08-28',
    readTime: '6 min read',
    category: 'General'
  },
  {
    id: 3,
    title: 'Top 10 Design Schools in India and Their Entrance Exams',
    excerpt: 'Everything you need to know about getting into premier design institutions.',
    author: 'Ms. Deepa Reddy',
    date: '2023-08-25',
    readTime: '10 min read',
    category: 'Design'
  }
];

const studyMaterials = [
  {
    id: 1,
    title: 'CLAT Mock Test Series',
    description: 'Practice with previous year questions and expert-curated mock tests.',
    type: 'Test Series',
    icon: FaFileAlt
  },
  {
    id: 2,
    title: 'CUET Study Guide 2024',
    description: 'Comprehensive study material covering all CUET sections.',
    type: 'Study Guide',
    icon: FaBook
  },
  {
    id: 3,
    title: 'IPMAT Preparation Strategy',
    description: 'Learn effective techniques to crack management entrance exams.',
    type: 'Video Course',
    icon: FaPlay
  }
];

const Resources = () => {
  return (
    <div className="space-y-20">
      {/* Header */}
      <section className="bg-primary text-white py-16 rounded-3xl">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-montserrat font-bold mb-6">
              Resource Hub
            </h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Access free study materials, blog articles, and practice tests to boost your exam preparation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-montserrat font-bold text-primary mb-8">
          Latest Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              className="card hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <span className="text-sm text-accent font-medium mb-4 block">
                {blog.category}
              </span>
              <h3 className="text-xl font-montserrat font-bold text-primary mb-3">
                {blog.title}
              </h3>
              <p className="text-gray-600 mb-4">{blog.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 mt-6 pt-6 border-t">
                <span>{blog.author}</span>
                <span>{blog.readTime}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Study Materials */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-montserrat font-bold text-primary mb-8">
          Free Study Materials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {studyMaterials.map((material, index) => (
            <motion.div
              key={material.id}
              className="card hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <material.icon className="h-12 w-12 text-primary mb-6" />
              <h3 className="text-xl font-montserrat font-bold text-primary mb-3">
                {material.title}
              </h3>
              <p className="text-gray-600 mb-6">{material.description}</p>
              <button className="btn-primary w-full flex items-center justify-center gap-2">
                <FaDownload />
                Download Now
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mock Test Preview */}
      <section className="bg-gray-50 py-16 rounded-3xl">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-montserrat font-bold text-primary mb-6">
                Try Our Mock Tests
              </h2>
              <p className="text-gray-600 mb-8">
                Experience exam-like conditions with our carefully crafted mock tests. Get detailed analysis and improvement suggestions.
              </p>
              <div className="card p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-montserrat font-bold text-primary">
                      CLAT Mock Test #12
                    </h3>
                    <p className="text-gray-600">100 questions • 120 minutes</p>
                  </div>
                  <button className="btn-primary">
                    Start Test
                  </button>
                </div>
                <div className="h-4 bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-accent rounded-full"
                    style={{ width: '60%' }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>Previous Score: 138/200</span>
                  <span>Avg. Score: 142/200</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4">
        <div className="card bg-primary text-white text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-montserrat font-bold mb-6">
              Stay Updated
            </h2>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for weekly exam tips, study materials, and important updates.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button type="submit" className="btn-secondary whitespace-nowrap">
                Subscribe Now
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
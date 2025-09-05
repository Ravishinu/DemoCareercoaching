import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaFilter, FaCalendar } from 'react-icons/fa';

const examEvents = [
  {
    id: 1,
    name: 'CLAT 2024',
    date: '2024-12-03',
    registrationStart: '2024-08-01',
    registrationEnd: '2024-11-15',
    category: 'law',
    stream: 'both'
  },
  {
    id: 2,
    name: 'CUET 2024',
    date: '2024-05-15',
    registrationStart: '2024-03-01',
    registrationEnd: '2024-04-30',
    category: 'general',
    stream: 'both'
  },
  {
    id: 3,
    name: 'IPMAT 2024',
    date: '2024-05-20',
    registrationStart: '2024-03-15',
    registrationEnd: '2024-05-01',
    category: 'management',
    stream: 'both'
  },
  {
    id: 4,
    name: 'NIFT 2024',
    date: '2024-02-05',
    registrationStart: '2023-11-01',
    registrationEnd: '2023-12-31',
    category: 'design',
    stream: 'arts'
  },
  {
    id: 5,
    name: 'CAT 2024',
    date: '2024-11-26',
    registrationStart: '2024-08-01',
    registrationEnd: '2024-09-30',
    category: 'management',
    stream: 'both'
  }
];

const Calendar = () => {
  const [filters, setFilters] = useState({
    stream: 'all',
    category: 'all'
  });

  const filteredEvents = examEvents.filter(event => {
    if (filters.stream !== 'all' && event.stream !== 'both' && event.stream !== filters.stream) return false;
    if (filters.category !== 'all' && event.category !== filters.category) return false;
    return true;
  });

  const handleDownload = () => {
    // Implement PDF download functionality
    console.log('Downloading calendar...');
  };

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
              Entrance Exam Calendar 2024
            </h1>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8">
              Stay updated with important dates and deadlines for all major entrance exams.
            </p>
            <button
              onClick={handleDownload}
              className="btn-secondary flex items-center gap-2 mx-auto"
            >
              <FaDownload />
              Download Full Calendar
            </button>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4">
        <div className="card">
          <div className="flex items-center gap-2 mb-6">
            <FaFilter className="text-primary" />
            <h2 className="text-xl font-montserrat font-bold">Filter Exams</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 mb-2">Stream</label>
              <select
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                value={filters.stream}
                onChange={(e) => setFilters(prev => ({ ...prev, stream: e.target.value }))}
              >
                <option value="all">All Streams</option>
                <option value="arts">Arts</option>
                <option value="science">Science</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Category</label>
              <select
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                value={filters.category}
                onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              >
                <option value="all">All Categories</option>
                <option value="law">Law</option>
                <option value="management">Management</option>
                <option value="design">Design</option>
                <option value="general">General</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Calendar Grid */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="card hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-montserrat font-bold text-primary mb-2">
                    {event.name}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaCalendar className="text-primary" />
                    <span>Exam Date: {new Date(event.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Registration Opens:</span>
                    <span className="font-medium">
                      {new Date(event.registrationStart).toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Registration Closes:</span>
                    <span className="font-medium">
                      {new Date(event.registrationEnd).toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}
                    </span>
                  </div>
                </div>

                <button className="btn-primary">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reminder Section */}
      <section className="bg-primary py-16 rounded-3xl">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-montserrat font-bold text-white mb-6">
              Never Miss an Important Date
            </h2>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              Subscribe to our notification service to get timely reminders about exam dates and deadlines.
            </p>
            <button className="btn-secondary">
              Set Exam Reminders
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Calendar;
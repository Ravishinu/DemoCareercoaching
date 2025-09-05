import { motion } from 'framer-motion';
import { FaGraduationCap, FaChalkboardTeacher, FaUsers } from 'react-icons/fa';

const About = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true }
  };

  const faculty = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Director & Lead Counselor',
      image: '/faculty/director.jpg',
      description: '15+ years of experience in career counseling and entrance exam coaching.'
    },
    {
      name: 'Prof. Priya Sharma',
      role: 'CLAT & CUET Expert',
      image: '/faculty/law-expert.jpg',
      description: 'Former law professor with expertise in entrance exam preparation.'
    },
    {
      name: 'Mr. Arun Verma',
      role: 'Management Expert',
      image: '/faculty/management-expert.jpg',
      description: 'IIM graduate with extensive experience in IPMAT and CAT coaching.'
    },
    {
      name: 'Ms. Deepa Reddy',
      role: 'Design & Creative Arts',
      image: '/faculty/design-expert.jpg',
      description: 'NIFT alumna specializing in design entrance exam preparation.'
    }
  ];

  return (
    <div className="space-y-20">
      {/* Mission Section */}
      <section className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          {...fadeIn}
        >
          <h1 className="text-4xl font-montserrat font-bold text-primary mb-6">
            About Career Compass
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            We are dedicated to helping students discover and pursue their ideal career paths through expert guidance and comprehensive entrance exam preparation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            {
              icon: FaGraduationCap,
              title: 'Our Mission',
              description: 'To empower students with the knowledge and skills needed to excel in their chosen career paths.'
            },
            {
              icon: FaChalkboardTeacher,
              title: 'Our Vision',
              description: 'To be the leading career guidance institute, known for excellence in entrance exam preparation.'
            },
            {
              icon: FaUsers,
              title: 'Our Values',
              description: 'Student-centric approach, excellence in teaching, and continuous innovation in education.'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="card text-center"
              {...fadeIn}
              transition={{ delay: 0.2 * index }}
            >
              <item.icon className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-montserrat font-bold text-primary mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            {...fadeIn}
          >
            <h2 className="text-3xl font-montserrat font-bold text-primary mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 mb-4">
              Founded in 2015, Career Compass began with a simple mission: to provide quality career guidance and entrance exam preparation to students after their 12th standard education.
            </p>
            <p className="text-gray-600">
              Over the years, we have helped thousands of students achieve their dreams of studying in premier institutions across India. Our success is measured by the achievements of our students.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          {...fadeIn}
        >
          <h2 className="text-3xl font-montserrat font-bold text-primary mb-6">
            Meet Our Expert Faculty
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our team consists of experienced professionals who are passionate about guiding students towards their dream careers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculty.map((member, index) => (
            <motion.div
              key={index}
              className="card text-center"
              {...fadeIn}
              transition={{ delay: 0.2 * index }}
            >
              <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/128';
                  }}
                />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-primary mb-2">
                {member.name}
              </h3>
              <p className="text-accent font-medium mb-2">{member.role}</p>
              <p className="text-gray-600 text-sm">{member.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 rounded-3xl">
        <div className="container mx-auto px-4 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-montserrat font-bold text-white mb-6">
              Join Our Success Story
            </h2>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              Take the first step towards your dream career with Career Compass.
            </p>
            <button className="btn-secondary">
              Schedule a Free Consultation
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
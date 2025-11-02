import { Course, Internship, Project } from './types';

export const DOMAIN_OPTIONS = [
    'AI / Machine Learning',
    'Data Science & Analytics',
    'Web Development (Full-Stack)',
    'Frontend Development',
    'Backend Development',
    'Mobile App Development (iOS/Android)',
    'Cloud Computing & DevOps',
    'Cybersecurity',
    'Game Development',
    'Blockchain Development',
    'UI/UX Design',
    '🤖 Let AI Choose For Me',
];

export const MOCK_COURSES: Course[] = [
  // AI / Machine Learning
  { id: 'c1', title: 'Machine Learning by Andrew Ng', platform: 'Coursera', domain: 'AI / Machine Learning', duration: '11 weeks', difficulty: 'Beginner', url: 'https://www.coursera.org/learn/machine-learning', cost: 'Paid', tags: ['machine learning', 'python', 'fundamentals', 'ai'] },
  { id: 'c2', title: 'Deep Learning Specialization', platform: 'Coursera', domain: 'AI / Machine Learning', duration: '5 months', difficulty: 'Intermediate', url: 'https://www.coursera.org/specializations/deep-learning', cost: 'Paid', tags: ['deep learning', 'neural networks', 'tensorflow', 'python', 'ai'] },
  { id: 'c10', title: 'CS50\'s Intro to AI with Python', platform: 'edX', domain: 'AI / Machine Learning', duration: '7 weeks', difficulty: 'Beginner', url: 'https://www.edx.org/learn/artificial-intelligence/harvard-university-cs50-s-introduction-to-artificial-intelligence-with-python', cost: 'Free', tags: ['ai', 'python', 'fundamentals', 'machine learning'] },
  { id: 'c11', title: 'PyTorch for Deep Learning', platform: 'freeCodeCamp', domain: 'AI / Machine Learning', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://www.youtube.com/watch?v=V_xro1bcAuA', cost: 'Free', tags: ['pytorch', 'deep learning', 'python', 'neural networks'] },
  { id: 'c21', title: 'TensorFlow Developer Certificate', platform: 'Coursera', domain: 'AI / Machine Learning', duration: '4 months', difficulty: 'Advanced', url: 'https://www.coursera.org/professional-certificates/tensorflow-in-practice', cost: 'Paid', tags: ['tensorflow', 'deep learning', 'computer vision', 'nlp', 'ai'] },
  { id: 'c29', title: 'Natural Language Processing Specialization', platform: 'Coursera', domain: 'AI / Machine Learning', duration: '4 months', difficulty: 'Intermediate', url: 'https://www.coursera.org/specializations/natural-language-processing', cost: 'Paid', tags: ['nlp', 'machine learning', 'python', 'ai'] },
  { id: 'c38', title: 'Intro to Machine Learning', platform: 'Udacity', domain: 'AI / Machine Learning', duration: '3 months', difficulty: 'Beginner', url: 'https://www.udacity.com/course/intro-to-machine-learning-with-tensorflow--ud187', cost: 'Free', tags: ['machine learning', 'tensorflow', 'python'] },
  { id: 'c39', title: 'AI For Everyone', platform: 'Coursera', domain: 'AI / Machine Learning', duration: '4 weeks', difficulty: 'Beginner', url: 'https://www.coursera.org/learn/ai-for-everyone', cost: 'Free', tags: ['ai', 'fundamentals', 'business'] },
  { id: 'c40', title: 'Advanced NLP with SpaCy', platform: 'Other', domain: 'AI / Machine Learning', duration: 'Self-paced', difficulty: 'Advanced', url: 'https://course.spacy.io/en/', cost: 'Free', tags: ['nlp', 'spacy', 'python', 'advanced'] },
  { id: 'c41', title: 'Reinforcement Learning Specialization', platform: 'Coursera', domain: 'AI / Machine Learning', duration: '4 months', difficulty: 'Advanced', url: 'https://www.coursera.org/specializations/reinforcement-learning', cost: 'Paid', tags: ['reinforcement learning', 'machine learning', 'python', 'advanced'] },

  // Data Science & Analytics
  { id: 'c3', title: 'Google Data Analytics Certificate', platform: 'Coursera', domain: 'Data Science & Analytics', duration: '6 months', difficulty: 'Beginner', url: 'https://www.coursera.org/professional-certificates/google-data-analytics', cost: 'Paid', tags: ['data analytics', 'sql', 'tableau', 'r', 'spreadsheets', 'data analysis'] },
  { id: 'c12', title: 'Python for Data Science', platform: 'YouTube', domain: 'Data Science & Analytics', duration: '4 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=LHBE6Q9XlzI', cost: 'Free', tags: ['python', 'data science', 'pandas', 'numpy'] },
  { id: 'c13', title: 'SQL for Data Analysis', platform: 'Udemy', domain: 'Data Science & Analytics', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://www.udemy.com/course/sql-for-data-analysis-beginner-sql-in-sql-server/', cost: 'Paid', tags: ['sql', 'database', 'data analytics', 'data analysis'] },
  { id: 'c22', title: 'Data Scientist with Python Track', platform: 'Other', domain: 'Data Science & Analytics', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://www.datacamp.com/tracks/data-scientist-with-python', cost: 'Paid', tags: ['python', 'data science', 'machine learning', 'pandas'] },
  { id: 'c30', title: 'Tableau 2022 A-Z', platform: 'Udemy', domain: 'Data Science & Analytics', duration: '9 hours', difficulty: 'Intermediate', url: 'https://www.udemy.com/course/tableau10/', cost: 'Paid', tags: ['tableau', 'data visualization', 'business intelligence'] },
  { id: 'c31', title: 'Data Analysis with Python', platform: 'freeCodeCamp', domain: 'Data Science & Analytics', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/', cost: 'Free', tags: ['python', 'pandas', 'numpy', 'matplotlib', 'data analysis'] },
  { id: 'c42', title: 'IBM Data Science Professional Certificate', platform: 'Coursera', domain: 'Data Science & Analytics', duration: '11 months', difficulty: 'Beginner', url: 'https://www.coursera.org/professional-certificates/ibm-data-science', cost: 'Paid', tags: ['data science', 'python', 'sql', 'machine learning'] },
  { id: 'c43', title: 'Intro to Data Analysis', platform: 'Udacity', domain: 'Data Science & Analytics', duration: '6 weeks', difficulty: 'Beginner', url: 'https://www.udacity.com/course/intro-to-data-analysis--ud170', cost: 'Free', tags: ['data analysis', 'python', 'numpy', 'pandas'] },
  
  // Web Development (Full-Stack)
  { id: 'n1', title: 'NPTEL: Joy of Computing using Python', platform: 'NPTEL', domain: 'Web Development (Full-Stack)', duration: '12 weeks', difficulty: 'Beginner', url: 'https://onlinecourses.nptel.ac.in/noc24_cs07/preview', cost: 'Free', tags: ['python', 'programming', 'fundamentals'] },
  { id: 'c14', title: 'The Odin Project', platform: 'Other', domain: 'Web Development (Full-Stack)', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://www.theodinproject.com/', cost: 'Free', tags: ['full-stack', 'html', 'css', 'javascript', 'ruby', 'nodejs', 'react'] },
  { id: 'c15', title: 'Full-Stack Web Dev with React', platform: 'Coursera', domain: 'Web Development (Full-Stack)', duration: '8 months', difficulty: 'Intermediate', url: 'https://www.coursera.org/specializations/full-stack-react', cost: 'Paid', tags: ['full-stack', 'react', 'nodejs', 'mongodb', 'express', 'mern'] },
  { id: 'c23', title: 'Full Stack Open', platform: 'Other', domain: 'Web Development (Full-Stack)', duration: 'Self-paced', difficulty: 'Advanced', url: 'https://fullstackopen.com/', cost: 'Free', tags: ['full-stack', 'react', 'nodejs', 'graphql', 'typescript', 'advanced'] },
  { id: 'c32', title: 'MERN Stack Course', platform: 'YouTube', domain: 'Web Development (Full-Stack)', duration: '12 hours', difficulty: 'Intermediate', url: 'https://www.youtube.com/watch?v=VsAY_p_b2wA', cost: 'Free', tags: ['mern', 'mongodb', 'express', 'react', 'nodejs'] },
  { id: 'c44', title: 'The Complete 2024 Web Development Bootcamp', platform: 'Udemy', domain: 'Web Development (Full-Stack)', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/', cost: 'Paid', tags: ['full-stack', 'html', 'css', 'javascript', 'nodejs', 'react', 'mongodb'] },
  { id: 'c45', title: 'CS50\'s Web Programming with Python and JavaScript', platform: 'edX', domain: 'Web Development (Full-Stack)', duration: '12 weeks', difficulty: 'Intermediate', url: 'https://www.edx.org/learn/web-development/harvard-university-cs50-s-web-programming-with-python-and-javascript', cost: 'Free', tags: ['python', 'django', 'javascript', 'html', 'css', 'sql'] },

  // Frontend Development
  { id: 'c4', title: 'Meta Front-End Developer Certificate', platform: 'Coursera', domain: 'Frontend Development', duration: '7 months', difficulty: 'Beginner', url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer', cost: 'Paid', tags: ['frontend', 'html', 'css', 'javascript', 'react', 'fundamentals'] },
  { id: 'c16', title: 'Learn React for Free', platform: 'YouTube', domain: 'Frontend Development', duration: '12 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=bMknfKXIFA8', cost: 'Free', tags: ['react', 'javascript', 'frontend'] },
  { id: 'c24', title: 'CSS for JS Developers', platform: 'Other', domain: 'Frontend Development', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://css-for-js.dev/', cost: 'Paid', tags: ['css', 'javascript', 'react', 'frontend', 'animations', 'advanced'] },
  { id: 'c25', title: 'JavaScript Algorithms and Data Structures', platform: 'freeCodeCamp', domain: 'Frontend Development', duration: '300 hours', difficulty: 'Beginner', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', cost: 'Free', tags: ['javascript', 'data structures', 'algorithms', 'fundamentals'] },
  { id: 'c33', title: 'Advanced React', platform: 'Other', domain: 'Frontend Development', duration: 'Self-paced', difficulty: 'Advanced', url: 'https://scrimba.com/learn/advancedreact', cost: 'Paid', tags: ['react', 'react hooks', 'performance', 'frontend', 'advanced'] },
  { id: 'c46', title: 'Frontend Masters Bootcamp', platform: 'Other', domain: 'Frontend Development', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://frontendmasters.com/bootcamp/', cost: 'Free', tags: ['html', 'css', 'javascript', 'frontend', 'fundamentals'] },

  // Backend Development
  { id: 'c5', title: 'IBM Back-End Development Certificate', platform: 'Coursera', domain: 'Backend Development', duration: '10 months', difficulty: 'Intermediate', url: 'https://www.coursera.org/professional-certificates/ibm-back-end-javascript-developer', cost: 'Paid', tags: ['backend', 'nodejs', 'express', 'sql', 'docker', 'devops', 'api'] },
  { id: 'c17', title: 'Node.js and Express.js - Full Course', platform: 'YouTube', domain: 'Backend Development', duration: '9 hours', difficulty: 'Intermediate', url: 'https://www.youtube.com/watch?v=Oe421JkE95Y', cost: 'Free', tags: ['nodejs', 'express', 'backend', 'api'] },
  { id: 'c26', title: 'Designing Data-Intensive Applications (Book)', platform: 'Other', domain: 'Backend Development', duration: 'Self-paced', difficulty: 'Advanced', url: 'https://www.amazon.com/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/1449373321', cost: 'Paid', tags: ['system design', 'databases', 'architecture', 'backend', 'advanced'] },
  { id: 'c34', title: 'Learn Python - Full Course for Beginners', platform: 'freeCodeCamp', domain: 'Backend Development', duration: '4 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw', cost: 'Free', tags: ['python', 'programming', 'fundamentals'] },
  { id: 'c35', title: 'Docker for Beginners', platform: 'YouTube', domain: 'Backend Development', duration: '4 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=fqMOX6JJhGo', cost: 'Free', tags: ['docker', 'containers', 'devops'] },
  { id: 'c47', title: 'Complete Guide to Go (Golang)', platform: 'Udemy', domain: 'Backend Development', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://www.udemy.com/course/go-the-complete-developers-guide/', cost: 'Paid', tags: ['go', 'golang', 'backend', 'api'] },
  
  // Cloud Computing & DevOps
  { id: 'c6', title: 'AWS Fundamentals Specialization', platform: 'Coursera', domain: 'Cloud Computing & DevOps', duration: '4 months', difficulty: 'Beginner', url: 'https://www.coursera.org/specializations/aws-fundamentals', cost: 'Paid', tags: ['aws', 'cloud', 'fundamentals'] },
  { id: 'c18', title: 'Introduction to Docker', platform: 'YouTube', domain: 'Cloud Computing & DevOps', duration: '2 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', cost: 'Free', tags: ['docker', 'containers', 'devops'] },
  { id: 'c19', title: 'Kubernetes Full Course', platform: 'YouTube', domain: 'Cloud Computing & DevOps', duration: '8 hours', difficulty: 'Intermediate', url: 'https://www.youtube.com/watch?v=d6WC5n9G_sA', cost: 'Free', tags: ['kubernetes', 'docker', 'devops', 'orchestration'] },
  { id: 'c27', title: 'Terraform for Beginners', platform: 'freeCodeCamp', domain: 'Cloud Computing & DevOps', duration: '3 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=Yp7-e6SL_bM', cost: 'Free', tags: ['terraform', 'iac', 'devops', 'aws'] },
  { id: 'c36', title: 'Google Cloud Digital Leader', platform: 'Coursera', domain: 'Cloud Computing & DevOps', duration: '1 month', difficulty: 'Beginner', url: 'https://www.coursera.org/learn/gcp-digital-leader-training', cost: 'Paid', tags: ['gcp', 'google cloud', 'fundamentals'] },
  { id: 'c48', title: 'DevOps Prerequisites Course', platform: 'freeCodeCamp', domain: 'Cloud Computing & DevOps', duration: '8 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=Wvf0mBNGjXY', cost: 'Free', tags: ['devops', 'linux', 'networking', 'fundamentals'] },
  { id: 'c49', title: 'AWS Certified Cloud Practitioner', platform: 'Udemy', domain: 'Cloud Computing & DevOps', duration: '14 hours', difficulty: 'Beginner', url: 'https://www.udemy.com/course/aws-certified-cloud-practitioner-new/', cost: 'Paid', tags: ['aws', 'cloud', 'certification'] },

  // Cybersecurity
  { id: 'n2', title: 'NPTEL: Intro to Cyber Security', platform: 'NPTEL', domain: 'Cybersecurity', duration: '8 weeks', difficulty: 'Intermediate', url: 'https://onlinecourses.nptel.ac.in/noc24_cs27/preview', cost: 'Free', tags: ['cybersecurity', 'networking', 'security', 'fundamentals'] },
  { id: 'c20', title: 'Google Cybersecurity Certificate', platform: 'Coursera', domain: 'Cybersecurity', duration: '6 months', difficulty: 'Beginner', url: 'https://www.coursera.org/professional-certificates/google-cybersecurity', cost: 'Paid', tags: ['cybersecurity', 'security', 'fundamentals'] },
  { id: 'c28', title: 'CompTIA Security+ (SY0-601) Full Course', platform: 'YouTube', domain: 'Cybersecurity', duration: '12 hours', difficulty: 'Intermediate', url: 'https://www.youtube.com/watch?v=9_d3aAPiM4g', cost: 'Free', tags: ['comptia', 'security+', 'cybersecurity', 'networking', 'certification'] },
  { id: 'c37', title: 'Ethical Hacking For Beginners', platform: 'Udemy', domain: 'Cybersecurity', duration: '16 hours', difficulty: 'Beginner', url: 'https://www.udemy.com/course/learn-ethical-hacking-from-scratch/', cost: 'Paid', tags: ['ethical hacking', 'penetration testing', 'security'] },
  { id: 'c50', title: 'Introduction to Cybersecurity', platform: 'freeCodeCamp', domain: 'Cybersecurity', duration: '4 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=2B-1KKa-i4M', cost: 'Free', tags: ['cybersecurity', 'security', 'fundamentals'] },

  // NEW: Mobile App Development
  { id: 'c51', title: 'Android Basics in Kotlin', platform: 'Other', domain: 'Mobile App Development (iOS/Android)', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://developer.android.com/courses/android-basics-kotlin/course', cost: 'Free', tags: ['mobile', 'android', 'kotlin', 'fundamentals'] },
  { id: 'c52', title: '100 Days of SwiftUI', platform: 'Other', domain: 'Mobile App Development (iOS/Android)', duration: '100 days', difficulty: 'Beginner', url: 'https://www.hackingwithswift.com/100/swiftui', cost: 'Free', tags: ['mobile', 'ios', 'swift', 'swiftui', 'fundamentals'] },
  { id: 'c53', title: 'React Native - The Practical Guide', platform: 'Udemy', domain: 'Mobile App Development (iOS/Android)', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://www.udemy.com/course/react-native-the-practical-guide/', cost: 'Paid', tags: ['mobile', 'react native', 'javascript', 'android', 'ios'] },
  { id: 'c54', title: 'Flutter & Dart - The Complete Guide', platform: 'Udemy', domain: 'Mobile App Development (iOS/Android)', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://www.udemy.com/course/learn-flutter-dart-to-build-ios-android-apps/', cost: 'Paid', tags: ['mobile', 'flutter', 'dart', 'android', 'ios'] },
  { id: 'c55', title: 'The Complete iOS App Development Bootcamp', platform: 'Udemy', domain: 'Mobile App Development (iOS/Android)', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://www.udemy.com/course/ios-13-app-development-bootcamp/', cost: 'Paid', tags: ['mobile', 'ios', 'swift'] },

  // NEW: Game Development
  { id: 'c56', title: 'Create with Code', platform: 'Other', domain: 'Game Development', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://learn.unity.com/course/create-with-code', cost: 'Free', tags: ['game development', 'unity', 'c#', 'fundamentals'] },
  { id: 'c57', title: 'Your first 2D game in Godot', platform: 'Other', domain: 'Game Development', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html', cost: 'Free', tags: ['game development', 'godot', 'gdscript', '2d'] },
  { id: 'c58', title: 'Unreal Engine 5 Beginner Tutorial', platform: 'YouTube', domain: 'Game Development', duration: '2 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=gQmiqMXJMtA', cost: 'Free', tags: ['game development', 'unreal engine', 'blueprints'] },
  { id: 'c59', title: 'Complete C# Unity Game Developer 2D', platform: 'Udemy', domain: 'Game Development', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://www.udemy.com/course/unitycourse/', cost: 'Paid', tags: ['game development', 'unity', 'c#', '2d'] },
  { id: 'c60', title: 'Unreal Engine 5 C++ Developer', platform: 'Udemy', domain: 'Game Development', duration: 'Self-paced', difficulty: 'Intermediate', url: 'https://www.udemy.com/course/unrealcourse/', cost: 'Paid', tags: ['game development', 'unreal engine', 'c++', 'advanced'] },

  // NEW: UI/UX Design
  { id: 'c61', title: 'Foundations of User Experience (UX) Design', platform: 'Coursera', domain: 'UI/UX Design', duration: '6 weeks', difficulty: 'Beginner', url: 'https://www.coursera.org/learn/foundations-user-experience-design', cost: 'Paid', tags: ['ui/ux', 'ux', 'design', 'fundamentals', 'research'] },
  { id: 'c62', title: 'Figma Tutorial for Beginners', platform: 'YouTube', domain: 'UI/UX Design', duration: '1 hour', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=jk1T0CdLxwU', cost: 'Free', tags: ['ui/ux', 'figma', 'ui', 'design'] },
  { id: 'c63', title: 'Introduction to User Experience Design', platform: 'Coursera', domain: 'UI/UX Design', duration: '4 weeks', difficulty: 'Beginner', url: 'https://www.coursera.org/learn/ux-design-fundamentals', cost: 'Free', tags: ['ui/ux', 'ux', 'design', 'fundamentals'] },
  { id: 'c64', title: 'Figma UI UX Design Essentials', platform: 'Udemy', domain: 'UI/UX Design', duration: '11 hours', difficulty: 'Beginner', url: 'https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/', cost: 'Paid', tags: ['ui/ux', 'figma', 'ui', 'design'] },
  { id: 'c65', title: 'UI & Web Design using Adobe Illustrator CC', platform: 'Udemy', domain: 'UI/UX Design', duration: '10 hours', difficulty: 'Intermediate', url: 'https://www.udemy.com/course/ui-and-web-design-using-adobe-illustrator-cc/', cost: 'Paid', tags: ['ui/ux', 'illustrator', 'ui', 'web design'] },

  // NEW: Blockchain Development
  { id: 'c66', title: 'Solidity, Blockchain, and Smart Contract Course', platform: 'freeCodeCamp', domain: 'Blockchain Development', duration: '32 hours', difficulty: 'Beginner', url: 'https://www.youtube.com/watch?v=M576WGiDBdQ', cost: 'Free', tags: ['blockchain', 'solidity', 'ethereum', 'smart contracts'] },
  { id: 'c67', title: 'Blockchain Specialization', platform: 'Coursera', domain: 'Blockchain Development', duration: '4 months', difficulty: 'Intermediate', url: 'https://www.coursera.org/specializations/blockchain', cost: 'Paid', tags: ['blockchain', 'ethereum', 'solidity', 'dapps'] },
  { id: 'c68', title: 'CryptoZombies', platform: 'Other', domain: 'Blockchain Development', duration: 'Self-paced', difficulty: 'Beginner', url: 'https://cryptozombies.io/', cost: 'Free', tags: ['blockchain', 'solidity', 'ethereum', 'gamified'] },
  { id: 'c69', title: 'The Complete NFT (Full Stack) dApp Course', platform: 'Udemy', domain: 'Blockchain Development', duration: '20 hours', difficulty: 'Advanced', url: 'https://www.udemy.com/course/the-complete-nft-full-stack-dapp-development-course/', cost: 'Paid', tags: ['blockchain', 'nft', 'solidity', 'full-stack', 'dapps'] },
  { id: 'c70', title: 'Ethereum and Solidity: The Complete Developer\'s Guide', platform: 'Udemy', domain: 'Blockchain Development', duration: '24 hours', difficulty: 'Intermediate', url: 'https://www.udemy.com/course/ethereum-and-solidity-the-complete-developers-guide/', cost: 'Paid', tags: ['blockchain', 'ethereum', 'solidity', 'smart contracts'] },
];

export const MOCK_INTERNSHIPS: Internship[] = [
    { id: 'i1', title: 'AI/ML Intern', company: 'Internshala', domain: 'AI / Machine Learning', duration: '3 months', stipend: '₹15,000/mo', url: 'https://internshala.com/internships/machine-learning-internship', tags: ['machine learning', 'ai', 'python', 'deep learning', 'nlp'] },
    { id: 'i2', title: 'Data Science Intern', company: 'LinkedIn', domain: 'Data Science & Analytics', duration: '6 months', stipend: '₹25,000/mo', url: 'https://www.linkedin.com/jobs/data-science-intern-jobs/', tags: ['data science', 'python', 'sql', 'data analytics', 'machine learning', 'data analysis'] },
    { id: 'i3', title: 'Web Development Intern', company: 'Other', domain: 'Web Development (Full-Stack)', duration: '4 months', stipend: 'Performance-based', url: 'https://www.linkedin.com/jobs/web-developer-intern-jobs/', tags: ['full-stack', 'react', 'nodejs', 'javascript', 'html', 'css', 'mern'] },
    { id: 'i4', title: 'Frontend Developer Intern', company: 'Internshala', domain: 'Frontend Development', duration: '6 months', stipend: '₹12,000/mo', url: 'https://internshala.com/internships/front-end-development-internship', tags: ['frontend', 'react', 'javascript', 'html', 'css'] },
    { id: 'i5', title: 'Cloud Intern', company: 'LinkedIn', domain: 'Cloud Computing & DevOps', duration: '3 months', stipend: '₹20,000/mo', url: 'https://www.linkedin.com/jobs/cloud-computing-intern-jobs/', tags: ['cloud', 'aws', 'devops', 'docker', 'kubernetes'] },
    { id: 'i6', title: 'Backend Developer Intern', company: 'Internshala', domain: 'Backend Development', duration: '3 months', stipend: '₹18,000/mo', url: 'https://internshala.com/internships/backend-development-internship', tags: ['backend', 'nodejs', 'python', 'sql', 'api', 'django'] },
    { id: 'i7', title: 'Cybersecurity Intern', company: 'LinkedIn', domain: 'Cybersecurity', duration: '6 months', stipend: '₹22,000/mo', url: 'https://www.linkedin.com/jobs/cyber-security-intern-jobs/', tags: ['cybersecurity', 'security', 'networking', 'penetration testing'] },
    { id: 'i8', title: 'Mobile App Development Intern', company: 'Internshala', domain: 'Mobile App Development (iOS/Android)', duration: '4 months', stipend: '₹15,000/mo', url: 'https://internshala.com/internships/mobile-app-development-internship', tags: ['mobile', 'android', 'ios', 'flutter', 'react native', 'swift', 'kotlin'] },
    { id: 'i9', title: 'Data Analyst Intern', company: 'LinkedIn', domain: 'Data Science & Analytics', duration: '3 months', stipend: '₹15,000/mo', url: 'https://www.linkedin.com/jobs/data-analyst-intern-jobs/', tags: ['data analytics', 'sql', 'excel', 'tableau', 'data analysis'] },
    { id: 'i10', title: 'Full Stack Developer Intern', company: 'LinkedIn', domain: 'Web Development (Full-Stack)', duration: '6 months', stipend: '₹30,000/mo', url: 'https://www.linkedin.com/jobs/full-stack-developer-intern-jobs/', tags: ['full-stack', 'react', 'nodejs', 'javascript', 'html', 'css', 'mern'] },
    { id: 'i11', title: 'Game Development Intern', company: 'LinkedIn', domain: 'Game Development', duration: '6 months', stipend: 'Varies', url: 'https://www.linkedin.com/jobs/game-developer-intern-jobs/', tags: ['game development', 'unity', 'unreal engine', 'c#', 'c++'] },
    { id: 'i12', title: 'UI/UX Design Intern', company: 'Internshala', domain: 'UI/UX Design', duration: '3 months', stipend: '₹10,000/mo', url: 'https://internshala.com/internships/ui-ux-design-internship', tags: ['ui/ux', 'figma', 'design', 'wireframing', 'prototyping'] },
    { id: 'i13', title: 'Blockchain Developer Intern', company: 'LinkedIn', domain: 'Blockchain Development', duration: '4 months', stipend: 'Varies', url: 'https://www.linkedin.com/jobs/blockchain-developer-intern-jobs/', tags: ['blockchain', 'solidity', 'ethereum', 'smart contracts', 'dapps'] },
];

export const MOCK_PROJECTS: Record<string, Omit<Project, 'id' | 'xp'>[]> = {
  'AI / Machine Learning': [
    { title: 'Email Spam Classifier', description: 'Build a simple model to classify emails as spam or not spam using natural language processing techniques.', difficulty: 'Beginner', skills: ['Python', 'Scikit-learn', 'NLTK'] },
    { title: 'Handwritten Digit Recognition', description: 'Create a neural network to recognize handwritten digits from the MNIST dataset.', difficulty: 'Intermediate', skills: ['TensorFlow/PyTorch', 'Computer Vision', 'CNNs'] },
    { title: 'Movie Recommendation System', description: 'Develop a system that recommends movies to users based on their past ratings using collaborative filtering.', difficulty: 'Advanced', skills: ['Python', 'Pandas', 'SurpriseLib'] },
    { title: 'Sentiment Analysis of Twitter Data', description: 'Analyze tweets to determine if the sentiment is positive, negative, or neutral.', difficulty: 'Intermediate', skills: ['Python', 'NLTK', 'Tweepy', 'TextBlob'] },
    { title: 'Image Captioning Model', description: 'Build a deep learning model that automatically generates captions for images.', difficulty: 'Advanced', skills: ['Python', 'TensorFlow/PyTorch', 'CNNs', 'RNNs'] },
  ],
  'Data Science & Analytics': [
    { title: 'Exploratory Data Analysis on Titanic Dataset', description: 'Analyze the classic Titanic dataset to find insights about survival rates based on different passenger attributes.', difficulty: 'Beginner', skills: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'] },
    { title: 'Sales Dashboard with Power BI/Tableau', description: 'Create an interactive dashboard to visualize sales data, tracking KPIs like revenue, units sold, and profit margin.', difficulty: 'Intermediate', skills: ['Power BI/Tableau', 'Data Visualization', 'SQL'] },
    { title: 'Customer Churn Prediction', description: 'Build a machine learning model to predict which customers are likely to cancel their subscription.', difficulty: 'Advanced', skills: ['Python', 'Scikit-learn', 'XGBoost'] },
    { title: 'COVID-19 Data Visualization', description: 'Create visualizations and a dashboard to track the spread and impact of COVID-19 using public datasets.', difficulty: 'Beginner', skills: ['Python', 'Pandas', 'Plotly'] },
    { title: 'House Price Prediction', description: 'Use regression models to predict house prices based on features like location, size, and number of rooms.', difficulty: 'Intermediate', skills: ['Python', 'Scikit-learn', 'Regression'] },
  ],
  'Web Development (Full-Stack)': [
    { title: 'Personal Portfolio Website', description: 'Build a static website to showcase your projects and skills. Deploy it using a service like Netlify or Vercel.', difficulty: 'Beginner', skills: ['HTML', 'CSS', 'JavaScript'] },
    { title: 'Full-Stack To-Do List App', description: 'Create a to-do list application with a React frontend, a Node.js/Express backend, and a PostgreSQL/MongoDB database.', difficulty: 'Intermediate', skills: ['React', 'Node.js', 'Express', 'SQL/NoSQL'] },
    { title: 'Real-time Chat Application', description: 'Develop a chat app where users can join rooms and send messages in real-time using WebSockets.', difficulty: 'Advanced', skills: ['React/Vue', 'Node.js', 'Socket.IO', 'Authentication'] },
    { title: 'Link Shortening Service', description: 'Build a service like Bitly that takes a long URL and generates a short one.', difficulty: 'Intermediate', skills: ['Node.js', 'Express', 'Redis'] },
    { title: 'E-commerce Platform', description: 'Build a full-featured e-commerce site with user authentication, product catalog, shopping cart, and payments.', difficulty: 'Advanced', skills: ['React/Next.js', 'Node.js', 'Stripe API'] },
  ],
  'Frontend Development': [
    { title: 'Responsive Landing Page', description: 'Code a pixel-perfect, responsive landing page from a design file (e.g., Figma).', difficulty: 'Beginner', skills: ['HTML', 'CSS', 'Flexbox/Grid'] },
    { title: 'Weather App', description: 'Build an app that fetches and displays weather data from a third-party API based on user input.', difficulty: 'Intermediate', skills: ['JavaScript', 'APIs', 'React/Vue'] },
    { title: 'E-commerce Shopping Cart', description: 'Implement a shopping cart with features like adding/removing items and updating quantities using a state management library.', difficulty: 'Advanced', skills: ['React/Vue', 'Redux/Vuex', 'State Management'] },
  ],
  'Backend Development': [
    { title: 'URL Shortener Service', description: 'Create an API that takes a long URL and returns a shortened, unique URL that redirects to the original link.', difficulty: 'Beginner', skills: ['Node.js/Python', 'Express/Flask', 'Hashing'] },
    { title: 'REST API for a Blog', description: 'Develop a complete RESTful API with CRUD operations for posts, users, and comments, including authentication.', difficulty: 'Intermediate', skills: ['Node.js/Django', 'REST APIs', 'JWT/OAuth', 'PostgreSQL'] },
    { title: 'Microservices-based Order System', description: 'Design a system with separate services for Users, Products, and Orders that communicate with each other.', difficulty: 'Advanced', skills: ['Docker', 'Kubernetes', 'RabbitMQ/Kafka', 'gRPC'] },
  ],
  'Mobile App Development (iOS/Android)': [
    { title: 'Tip Calculator', description: 'A simple app to calculate tips and split bills.', difficulty: 'Beginner', skills: ['SwiftUI/Kotlin', 'Basic UI'] },
    { title: 'Recipe Finder App', description: 'An app that fetches recipes from an API and displays them.', difficulty: 'Intermediate', skills: ['SwiftUI/Jetpack Compose', 'API Integration', 'State Management'] },
    { title: 'Social Media Clone', description: 'Build a simplified version of a social media app with posts, comments, and user profiles.', difficulty: 'Advanced', skills: ['SwiftUI/Kotlin', 'Firebase', 'MVVM'] },
  ],
  'Cloud Computing & DevOps': [
    { title: 'Deploy a Static Website to AWS S3', description: 'Host a simple HTML/CSS website on AWS S3 with CloudFront for distribution.', difficulty: 'Beginner', skills: ['AWS S3', 'CloudFront'] },
    { title: 'CI/CD Pipeline for a Web App', description: 'Create a pipeline using GitHub Actions to automatically test and deploy a simple web application.', difficulty: 'Intermediate', skills: ['CI/CD', 'GitHub Actions', 'Docker'] },
    { title: 'Serverless API with AWS Lambda', description: 'Build a REST API using AWS Lambda and API Gateway that interacts with a DynamoDB database.', difficulty: 'Advanced', skills: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Serverless Framework'] },
  ],
  'Cybersecurity': [
    { title: 'Simple Keylogger in Python', description: 'Write a basic keylogger to understand how they work (for educational purposes only).', difficulty: 'Beginner', skills: ['Python', 'pynput'] },
    { title: 'Vulnerability Scanner Script', description: 'Write a script to scan a network for open ports and common vulnerabilities.', difficulty: 'Intermediate', skills: ['Python', 'Nmap', 'Sockets'] },
    { title: 'Password Strength Checker', description: 'Create a tool that evaluates the strength of a password based on various criteria.', difficulty: 'Beginner', skills: ['JavaScript/Python', 'Regular Expressions'] },
  ],
  'Game Development': [
    { title: 'Pong Clone', description: 'Recreate the classic arcade game Pong in a game engine like Unity or Godot.', difficulty: 'Beginner', skills: ['Unity/Godot', 'C#/GDScript'] },
    { title: '2D Platformer Game', description: 'Build a simple 2D platformer with player movement, enemies, and collectibles.', difficulty: 'Intermediate', skills: ['Unity/Godot', 'Game Logic', 'Sprite Animation'] },
    { title: 'Endless Runner', description: 'Create an endless runner game like Temple Run or Subway Surfers.', difficulty: 'Intermediate', skills: ['Unity/Unreal', 'Procedural Generation'] },
  ],
  'Blockchain Development': [
    { title: 'Create Your Own Cryptocurrency', description: 'Build a basic cryptocurrency on the Ethereum blockchain using Solidity.', difficulty: 'Beginner', skills: ['Solidity', 'Ethereum', 'Truffle'] },
    { title: 'Decentralized Voting Application', description: 'Create a smart contract that allows for secure and transparent voting.', difficulty: 'Intermediate', skills: ['Solidity', 'Web3.js', 'Smart Contracts'] },
    { title: 'NFT Minting DApp', description: 'Build a decentralized application (DApp) that allows users to mint their own NFTs.', difficulty: 'Advanced', skills: ['Solidity (ERC-721)', 'Hardhat', 'React', 'Ethers.js'] },
  ],
  'UI/UX Design': [
    { title: 'Redesign a Local Business Website', description: 'Choose a local business and create a complete redesign proposal in Figma, focusing on user experience.', difficulty: 'Beginner', skills: ['Figma', 'User Research', 'Wireframing'] },
    { title: 'Design a Mobile Banking App', description: 'Create a high-fidelity prototype for a mobile banking app, including user flows for transfers and payments.', difficulty: 'Intermediate', skills: ['Figma/Sketch', 'Prototyping', 'User Flows'] },
    { title: 'Usability Testing for an Existing App', description: 'Conduct a usability test for a popular app, identify pain points, and propose design solutions.', difficulty: 'Advanced', skills: ['Usability Testing', 'User Interviews', 'Heuristic Evaluation'] },
  ],
};
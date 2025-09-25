import React from 'react';
import { DeveloperCard } from '../components/Developer/DeveloperCard';
import { User } from '../types';

// Mock data with more diverse developers
const mockDevelopers: User[] = [
  {
    _id: '1',
    username: 'johndoe',
    email: 'john@example.com',
    fullName: 'John Doe',
    bio: 'Full-stack developer with 5+ years of experience. Passionate about React, Node.js, and building scalable applications.',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'],
    githubUrl: 'https://github.com/johndoe',
    linkedinUrl: 'https://linkedin.com/in/johndoe',
    portfolioUrl: 'https://johndoe.dev',
    followers: ['2', '3', '8', '12'],
    following: ['2', '5', '9'],
    createdAt: '2024-01-01',
  },
  {
    _id: '2',
    username: 'janedoe',
    email: 'jane@example.com',
    fullName: 'Jane Doe',
    bio: 'Frontend developer and UI/UX designer. I love creating beautiful and intuitive user experiences.',
    skills: ['React', 'Vue.js', 'CSS', 'Figma', 'JavaScript'],
    githubUrl: 'https://github.com/janedoe',
    linkedinUrl: 'https://linkedin.com/in/janedoe',
    followers: ['1', '3', '7', '11', '15'],
    following: ['1', '3', '6', '10'],
    createdAt: '2024-01-01',
  },
  {
    _id: '3',
    username: 'mikejohnson',
    email: 'mike@example.com',
    fullName: 'Mike Johnson',
    bio: 'Backend engineer specializing in microservices and cloud architecture. Always learning new technologies.',
    skills: ['Python', 'Django', 'Docker', 'Kubernetes', 'PostgreSQL'],
    githubUrl: 'https://github.com/mikejohnson',
    followers: ['1', '2', '9', '13'],
    following: ['1', '4', '8'],
    createdAt: '2024-01-01',
  },
  {
    _id: '4',
    username: 'sarahwilson',
    email: 'sarah@example.com',
    fullName: 'Sarah Wilson',
    bio: 'Mobile app developer with expertise in React Native and Flutter. Building the future of mobile experiences.',
    skills: ['React Native', 'Flutter', 'Dart', 'iOS', 'Android'],
    githubUrl: 'https://github.com/sarahwilson',
    portfolioUrl: 'https://sarahwilson.dev',
    followers: ['1', '6', '10'],
    following: ['2', '3', '7', '14'],
    createdAt: '2024-01-01',
  },
  {
    _id: '5',
    username: 'alexchen',
    email: 'alex@example.com',
    fullName: 'Alex Chen',
    bio: 'DevOps engineer and cloud architect. Passionate about automation, CI/CD, and infrastructure as code.',
    skills: ['AWS', 'Terraform', 'Jenkins', 'Docker', 'Kubernetes', 'Linux'],
    githubUrl: 'https://github.com/alexchen',
    linkedinUrl: 'https://linkedin.com/in/alexchen',
    followers: ['3', '8', '12', '16'],
    following: ['1', '9', '11'],
    createdAt: '2023-11-15',
  },
  {
    _id: '6',
    username: 'emilydavis',
    email: 'emily@example.com',
    fullName: 'Emily Davis',
    bio: 'Data scientist and machine learning engineer. Turning data into insights and building intelligent systems.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'SQL', 'R'],
    githubUrl: 'https://github.com/emilydavis',
    portfolioUrl: 'https://emilydavis.ai',
    followers: ['2', '4', '7', '13', '17'],
    following: ['5', '8', '12'],
    createdAt: '2023-12-03',
  },
  {
    _id: '7',
    username: 'davidkim',
    email: 'david@example.com',
    fullName: 'David Kim',
    bio: 'Game developer and graphics programmer. Creating immersive experiences with Unity and Unreal Engine.',
    skills: ['Unity', 'C#', 'Unreal Engine', 'C++', 'Blender', 'OpenGL'],
    githubUrl: 'https://github.com/davidkim',
    linkedinUrl: 'https://linkedin.com/in/davidkim',
    portfolioUrl: 'https://davidkim.games',
    followers: ['2', '6', '11', '18'],
    following: ['4', '9', '15'],
    createdAt: '2023-10-20',
  },
  {
    _id: '8',
    username: 'mariagonzalez',
    email: 'maria@example.com',
    fullName: 'Maria Gonzalez',
    bio: 'Cybersecurity specialist and ethical hacker. Protecting digital assets and educating about security best practices.',
    skills: ['Cybersecurity', 'Penetration Testing', 'Python', 'Linux', 'Network Security'],
    githubUrl: 'https://github.com/mariagonzalez',
    linkedinUrl: 'https://linkedin.com/in/mariagonzalez',
    followers: ['1', '5', '14', '19'],
    following: ['3', '6', '10'],
    createdAt: '2023-09-12',
  },
  {
    _id: '9',
    username: 'tomanderson',
    email: 'tom@example.com',
    fullName: 'Tom Anderson',
    bio: 'Blockchain developer and Web3 enthusiast. Building decentralized applications and smart contracts.',
    skills: ['Solidity', 'Web3', 'Ethereum', 'JavaScript', 'React', 'Truffle'],
    githubUrl: 'https://github.com/tomanderson',
    portfolioUrl: 'https://tomanderson.web3',
    followers: ['1', '3', '7', '16', '20'],
    following: ['5', '11', '13'],
    createdAt: '2023-08-25',
  },
  {
    _id: '10',
    username: 'lisawhite',
    email: 'lisa@example.com',
    fullName: 'Lisa White',
    bio: 'QA engineer and test automation specialist. Ensuring software quality through comprehensive testing strategies.',
    skills: ['Selenium', 'Jest', 'Cypress', 'Java', 'Python', 'API Testing'],
    githubUrl: 'https://github.com/lisawhite',
    linkedinUrl: 'https://linkedin.com/in/lisawhite',
    followers: ['2', '4', '8', '12'],
    following: ['6', '14', '17'],
    createdAt: '2023-07-18',
  },
  {
    _id: '11',
    username: 'ryanlee',
    email: 'ryan@example.com',
    fullName: 'Ryan Lee',
    bio: 'iOS developer specializing in Swift and SwiftUI. Creating beautiful native mobile experiences for Apple platforms.',
    skills: ['Swift', 'SwiftUI', 'iOS', 'Xcode', 'Core Data', 'UIKit'],
    githubUrl: 'https://github.com/ryanlee',
    portfolioUrl: 'https://ryanlee.dev',
    followers: ['2', '7', '9', '15'],
    following: ['4', '12', '18'],
    createdAt: '2023-06-30',
  },
  {
    _id: '12',
    username: 'sophiabrown',
    email: 'sophia@example.com',
    fullName: 'Sophia Brown',
    bio: 'Product manager turned developer. Bridging the gap between business requirements and technical implementation.',
    skills: ['Product Management', 'JavaScript', 'React', 'SQL', 'Analytics', 'Agile'],
    githubUrl: 'https://github.com/sophiabrown',
    linkedinUrl: 'https://linkedin.com/in/sophiabrown',
    followers: ['1', '5', '10', '16', '19'],
    following: ['2', '8', '11'],
    createdAt: '2023-05-14',
  },
  {
    _id: '13',
    username: 'carlosmartinez',
    email: 'carlos@example.com',
    fullName: 'Carlos Martinez',
    bio: 'Ruby on Rails developer and open source contributor. Building web applications with clean, maintainable code.',
    skills: ['Ruby', 'Rails', 'PostgreSQL', 'Redis', 'Sidekiq', 'RSpec'],
    githubUrl: 'https://github.com/carlosmartinez',
    linkedinUrl: 'https://linkedin.com/in/carlosmartinez',
    followers: ['3', '6', '9', '17'],
    following: ['1', '7', '14'],
    createdAt: '2023-04-22',
  },
  {
    _id: '14',
    username: 'rachelgreen',
    email: 'rachel@example.com',
    fullName: 'Rachel Green',
    bio: 'Technical writer and developer advocate. Making complex technologies accessible through clear documentation.',
    skills: ['Technical Writing', 'Documentation', 'JavaScript', 'Python', 'API Design'],
    githubUrl: 'https://github.com/rachelgreen',
    portfolioUrl: 'https://rachelgreen.writes',
    followers: ['8', '10', '12', '13', '20'],
    following: ['6', '9', '15'],
    createdAt: '2023-03-08',
  },
  {
    _id: '15',
    username: 'jameswright',
    email: 'james@example.com',
    fullName: 'James Wright',
    bio: 'Systems programmer and performance optimization expert. Working on low-level systems and high-performance computing.',
    skills: ['C', 'C++', 'Rust', 'Assembly', 'Linux', 'Performance Optimization'],
    githubUrl: 'https://github.com/jameswright',
    linkedinUrl: 'https://linkedin.com/in/jameswright',
    followers: ['2', '7', '11', '14'],
    following: ['3', '13', '16'],
    createdAt: '2023-02-19',
  },
  {
    _id: '16',
    username: 'annasmith',
    email: 'anna@example.com',
    fullName: 'Anna Smith',
    bio: 'Frontend architect and accessibility advocate. Building inclusive web experiences that work for everyone.',
    skills: ['React', 'TypeScript', 'Accessibility', 'CSS', 'Webpack', 'Testing'],
    githubUrl: 'https://github.com/annasmith',
    portfolioUrl: 'https://annasmith.a11y',
    followers: ['5', '9', '12', '15', '18'],
    following: ['2', '10', '17'],
    createdAt: '2023-01-11',
  },
  {
    _id: '17',
    username: 'kevinwang',
    email: 'kevin@example.com',
    fullName: 'Kevin Wang',
    bio: 'Database administrator and data engineer. Designing scalable data architectures and optimizing database performance.',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Apache Spark', 'ETL', 'Data Modeling'],
    githubUrl: 'https://github.com/kevinwang',
    linkedinUrl: 'https://linkedin.com/in/kevinwang',
    followers: ['6', '10', '13', '16'],
    following: ['8', '14', '19'],
    createdAt: '2022-12-05',
  },
  {
    _id: '18',
    username: 'jessicataylor',
    email: 'jessica@example.com',
    fullName: 'Jessica Taylor',
    bio: 'UX engineer and design systems specialist. Creating consistent, scalable design systems for modern applications.',
    skills: ['Design Systems', 'React', 'Storybook', 'Figma', 'CSS-in-JS', 'Animation'],
    githubUrl: 'https://github.com/jessicataylor',
    portfolioUrl: 'https://jessicataylor.design',
    followers: ['7', '11', '16', '19'],
    following: ['2', '4', '12'],
    createdAt: '2022-11-28',
  },
  {
    _id: '19',
    username: 'markjohnson',
    email: 'mark@example.com',
    fullName: 'Mark Johnson',
    bio: 'Site reliability engineer focused on building resilient, scalable infrastructure. Monitoring, alerting, and automation.',
    skills: ['SRE', 'Monitoring', 'Prometheus', 'Grafana', 'Go', 'Incident Response'],
    githubUrl: 'https://github.com/markjohnson',
    linkedinUrl: 'https://linkedin.com/in/markjohnson',
    followers: ['8', '12', '17', '18'],
    following: ['5', '15', '20'],
    createdAt: '2022-10-15',
  },
  {
    _id: '20',
    username: 'laurawilliams',
    email: 'laura@example.com',
    fullName: 'Laura Williams',
    bio: 'AI/ML researcher and computer vision specialist. Developing cutting-edge algorithms for image recognition and analysis.',
    skills: ['Computer Vision', 'Deep Learning', 'OpenCV', 'TensorFlow', 'Python', 'Research'],
    githubUrl: 'https://github.com/laurawilliams',
    portfolioUrl: 'https://laurawilliams.ai',
    followers: ['6', '9', '14', '19'],
    following: ['13', '16', '17'],
    createdAt: '2022-09-03',
  },
  {
    _id: '46',
    username: 'averysmith',
    email: 'avery@blog.com',
    fullName: 'Avery Smith',
    bio: 'Serverless enthusiast and JAMstack advocate. Building scalable web apps with Next.js and Vercel.',
    skills: ['Next.js', 'Vercel', 'TypeScript', 'MongoDB'],
    githubUrl: 'https://github.com/averysmith',
    linkedinUrl: 'https://linkedin.com/in/averysmith',
    portfolioUrl: 'https://averysmith.dev',
    followers: ['2', '5', '9', '12'],
    following: ['3', '7', '10'],
    createdAt: '2024-01-01',
  },
  {
    _id: '47',
    username: 'leowalker',
    email: 'leo@iot.com',
    fullName: 'Leo Walker',
    bio: 'IoT fleet specialist and real-time systems engineer. Passionate about MQTT and device management.',
    skills: ['Angular', 'MQTT', 'NestJS', 'PostgreSQL'],
    githubUrl: 'https://github.com/leowalker',
    linkedinUrl: 'https://linkedin.com/in/leowalker',
    followers: ['1', '4', '8', '13'],
    following: ['2', '6', '11'],
    createdAt: '2024-01-01',
  },
  {
    _id: '48',
    username: 'zoewilson',
    email: 'zoe@fintech.com',
    fullName: 'Zoe Wilson',
    bio: 'Fintech microservices engineer. Building scalable payment and analytics systems with Go and Docker.',
    skills: ['Go', 'Docker', 'gRPC', 'Prometheus'],
    githubUrl: 'https://github.com/zoewilson',
    linkedinUrl: 'https://linkedin.com/in/zoewilson',
    followers: ['3', '7', '12', '15'],
    following: ['4', '8', '14'],
    createdAt: '2024-01-01',
  },
  {
    _id: '49',
    username: 'rajpatel',
    email: 'raj@ai.com',
    fullName: 'Raj Patel',
    bio: 'AI resume expert and FastAPI contributor. Helping people land their dream jobs with AI.',
    skills: ['FastAPI', 'TensorFlow', 'React', 'Redux'],
    githubUrl: 'https://github.com/rajpatel',
    linkedinUrl: 'https://linkedin.com/in/rajpatel',
    followers: ['5', '9', '13', '16'],
    following: ['6', '10', '15'],
    createdAt: '2024-01-01',
  },
  {
    _id: '50',
    username: 'olgakuznetsova',
    email: 'olga@devops.com',
    fullName: 'Olga Kuznetsova',
    bio: 'DevOps automation engineer. Open source contributor to Bash, Terraform, and GitHub Actions projects.',
    skills: ['Bash', 'Terraform', 'GitHub Actions', 'AWS'],
    githubUrl: 'https://github.com/olgakuznetsova',
    linkedinUrl: 'https://linkedin.com/in/olgakuznetsova',
    followers: ['6', '11', '14', '18'],
    following: ['7', '12', '16'],
    createdAt: '2024-01-01',
  },
  {
    _id: '51',
    username: 'emmaroberts',
    email: 'emma@health.com',
    fullName: 'Emma Roberts',
    bio: 'Healthcare software engineer. Building HIPAA-compliant portals and telemedicine solutions.',
    skills: ['Django', 'React', 'Twilio', 'Docker'],
    githubUrl: 'https://github.com/emmaroberts',
    linkedinUrl: 'https://linkedin.com/in/emmaroberts',
    followers: ['8', '13', '17', '20'],
    following: ['9', '14', '19'],
    createdAt: '2024-01-01',
  },
  {
    _id: '52',
    username: 'frankfit',
    email: 'frank@fitness.com',
    fullName: 'Frank Fit',
    bio: 'Mobile developer and fitness app creator. Specializes in Flutter, Firebase, and real-time chat.',
    skills: ['Flutter', 'Firebase', 'Dart', 'Socket.io'],
    githubUrl: 'https://github.com/frankfit',
    linkedinUrl: 'https://linkedin.com/in/frankfit',
    followers: ['10', '15', '19', '22'],
    following: ['11', '16', '20'],
    createdAt: '2024-01-01',
  },
  {
    _id: '53',
    username: 'harryiot',
    email: 'harry@iot.com',
    fullName: 'Harry IoT',
    bio: 'IoT engineer and smart home dashboard builder. Loves MQTT, Node.js, and Vue.js.',
    skills: ['MQTT', 'Node.js', 'Vue.js', 'Redis'],
    githubUrl: 'https://github.com/harryiot',
    linkedinUrl: 'https://linkedin.com/in/harryiot',
    followers: ['12', '17', '21', '24'],
    following: ['13', '18', '22'],
    createdAt: '2024-01-01',
  },
  {
    _id: '54',
    username: 'ireneplanner',
    email: 'irene@travel.com',
    fullName: 'Irene Travel',
    bio: 'Full stack developer and travel tech enthusiast. Building booking platforms with Next.js and Stripe.',
    skills: ['Next.js', 'Stripe', 'PostgreSQL', 'Redux'],
    githubUrl: 'https://github.com/ireneplanner',
    linkedinUrl: 'https://linkedin.com/in/ireneplanner',
    followers: ['14', '19', '23', '26'],
    following: ['15', '20', '24'],
    createdAt: '2024-01-01',
  },
  {
    _id: '55',
    username: 'jackhealth',
    email: 'jack@health.com',
    fullName: 'Jack Health',
    bio: 'Healthcare engineer and telemedicine portal builder. Expert in Django, React, and WebRTC.',
    skills: ['Django', 'React', 'WebRTC', 'Twilio'],
    githubUrl: 'https://github.com/jackhealth',
    linkedinUrl: 'https://linkedin.com/in/jackhealth',
    followers: ['16', '21', '25', '28'],
    following: ['17', '22', '26'],
    createdAt: '2024-01-01',
  },
  {
    _id: '56',
    username: 'noahwright',
    email: 'noah@edge.dev',
    fullName: 'Noah Wright',
    bio: 'Edge runtime specialist. Shipping low-latency apps with Cloudflare Workers and Bun.',
    skills: ['Cloudflare Workers', 'Bun', 'TypeScript', 'KV'],
    githubUrl: 'https://github.com/noahwright',
    linkedinUrl: 'https://linkedin.com/in/noahwright',
    followers: ['11', '14', '20'],
    following: ['4', '6', '13'],
    createdAt: '2024-02-10',
  },
  {
    _id: '57',
    username: 'priyaa',
    email: 'priya@cloud.ai',
    fullName: 'Priya Anand',
    bio: 'Platform engineer turning ML research into reliable services. K8s and MLOps fan.',
    skills: ['Kubernetes', 'Kubeflow', 'MLflow', 'Python', 'GCP'],
    githubUrl: 'https://github.com/priya-anand',
    portfolioUrl: 'https://priya.dev',
    followers: ['5', '8', '19', '23'],
    following: ['6', '12', '18'],
    createdAt: '2023-11-09',
  },
  {
    _id: '58',
    username: 'omarh',
    email: 'omar@realtime.io',
    fullName: 'Omar Hassan',
    bio: 'Realtime apps and websockets at scale. Event-driven everything.',
    skills: ['WebSockets', 'Redis', 'NestJS', 'TypeScript', 'NATS'],
    githubUrl: 'https://github.com/omarh',
    linkedinUrl: 'https://linkedin.com/in/omarh',
    followers: ['7', '12', '18'],
    following: ['2', '9', '15'],
    createdAt: '2024-03-02',
  },
  {
    _id: '59',
    username: 'giulia',
    email: 'giulia@data.io',
    fullName: 'Giulia Rossi',
    bio: 'Analytics engineer. Turning messy data into delightful models with dbt.',
    skills: ['dbt', 'Snowflake', 'SQL', 'Airflow'],
    githubUrl: 'https://github.com/giuliarossi',
    linkedinUrl: 'https://linkedin.com/in/giuliarossi',
    followers: ['3', '10', '16', '22'],
    following: ['4', '11', '17'],
    createdAt: '2023-08-21',
  },
  {
    _id: '60',
    username: 'yukitanaka',
    email: 'yuki@frontend.jp',
    fullName: 'Yuki Tanaka',
    bio: 'Web performance and a11y. Making the web fast and inclusive.',
    skills: ['Performance', 'Accessibility', 'React', 'Vitest'],
    githubUrl: 'https://github.com/yukitanaka',
    portfolioUrl: 'https://yuki.dev',
    followers: ['6', '9', '14'],
    following: ['1', '3', '8'],
    createdAt: '2022-12-01',
  },
  {
    _id: '61',
    username: 'mikhail',
    email: 'mikhail@systems.ru',
    fullName: 'Mikhail Ivanov',
    bio: 'Distributed systems and observability. Writes more logs than code.',
    skills: ['Go', 'gRPC', 'OpenTelemetry', 'Kubernetes', 'PostgreSQL'],
    githubUrl: 'https://github.com/mikhail-ivanov',
    linkedinUrl: 'https://linkedin.com/in/mikhail-ivanov',
    followers: ['8', '12', '19', '24'],
    following: ['5', '13', '21'],
    createdAt: '2023-07-12',
  },
  {
    _id: '62',
    username: 'amelia',
    email: 'amelia@design.systems',
    fullName: 'Amelia Clark',
    bio: 'Design systems engineer. Bridging designers and codebases.',
    skills: ['Storybook', 'Figma', 'React', 'TailwindCSS'],
    githubUrl: 'https://github.com/ameliaclark',
    linkedinUrl: 'https://linkedin.com/in/ameliaclark',
    followers: ['9', '11', '15', '20'],
    following: ['2', '6', '10'],
    createdAt: '2023-06-05',
  },
  {
    _id: '63',
    username: 'felipe',
    email: 'felipe@serverless.br',
    fullName: 'Felipe Santos',
    bio: 'Serverless and event-driven workflows on AWS. Costs down, throughput up.',
    skills: ['AWS Lambda', 'Step Functions', 'TypeScript', 'DynamoDB'],
    githubUrl: 'https://github.com/felipesantos',
    linkedinUrl: 'https://linkedin.com/in/felipesantos',
    followers: ['4', '7', '13'],
    following: ['6', '9', '16'],
    createdAt: '2024-01-22',
  },
  {
    _id: '64',
    username: 'nina.ml',
    email: 'nina@mlops.io',
    fullName: 'Nina Müller',
    bio: 'Applied NLP and LLMops. Shipping retrieval-augmented apps.',
    skills: ['Transformers', 'LangChain', 'FastAPI', 'Vector DBs'],
    githubUrl: 'https://github.com/nina-ml',
    portfolioUrl: 'https://nina.ai',
    followers: ['5', '10', '14', '19', '23'],
    following: ['7', '12', '18'],
    createdAt: '2024-04-03',
  },
  {
    _id: '65',
    username: 'liamgreen',
    email: 'liam@security.dev',
    fullName: 'Liam Green',
    bio: 'AppSec engineer. Automating security into CI/CD pipelines.',
    skills: ['Security', 'SAST', 'DAST', 'GitHub Actions', 'Node.js'],
    githubUrl: 'https://github.com/liamgreen',
    linkedinUrl: 'https://linkedin.com/in/liamgreen',
    followers: ['3', '8', '12', '16'],
    following: ['1', '5', '9'],
    createdAt: '2023-09-29',
  },
];

export const Developers: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedSkills, setSelectedSkills] = React.useState<string[]>([]);

  const allSkills = Array.from(
    new Set(mockDevelopers.flatMap(dev => dev.skills))
  ).sort();

  const filteredDevelopers = mockDevelopers.filter(developer => {
    const matchesSearch = developer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         developer.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         developer.bio?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSkills = selectedSkills.length === 0 || 
                         selectedSkills.some(skill => developer.skills.includes(skill));
    
    return matchesSearch && matchesSkills;
  });

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Developers</h1>
        <p className="text-gray-600">Connect with talented developers from around the world</p>
        <div className="mt-4 text-sm text-gray-500">
          Showing {filteredDevelopers.length} of {mockDevelopers.length} developers
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search developers by name, username, or bio..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Skills Filter */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Filter by skills:</h3>
          <div className="flex flex-wrap gap-2">
            {allSkills.map(skill => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedSkills.includes(skill)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
          {selectedSkills.length > 0 && (
            <button
              onClick={() => setSelectedSkills([])}
              className="mt-2 text-sm text-primary-600 hover:text-primary-700"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDevelopers.map(developer => (
          <DeveloperCard key={developer._id} developer={developer} />
        ))}
      </div>

      {filteredDevelopers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No developers found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedSkills([]);
            }}
            className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
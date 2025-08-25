import React from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Calendar, User, Heart, Eye } from 'lucide-react';
import { Project } from '../types';

// Mock projects data
const mockProjects: Project[] = [
  {
    _id: '1',
    title: 'DevConnect Social Platform',
    description: 'A full-stack social platform for developers to connect, share projects, and collaborate. Built with React, Node.js, and MongoDB.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/johndoe/devconnect',
    liveUrl: 'https://devconnect.vercel.app',
    imageUrl: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '1',
      username: 'johndoe',
      email: 'john@example.com',
      fullName: 'John Doe',
      bio: 'Full-stack developer',
      skills: ['React', 'Node.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-15T09:00:00Z',
  },
  {
    _id: '2',
    title: 'AI-Powered Code Review Tool',
    description: 'Machine learning tool that automatically reviews code and suggests improvements. Uses GPT-4 for intelligent code analysis.',
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'React', 'Docker'],
    githubUrl: 'https://github.com/emilydavis/ai-code-review',
    liveUrl: 'https://ai-code-review.com',
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '6',
      username: 'emilydavis',
      email: 'emily@example.com',
      fullName: 'Emily Davis',
      bio: 'Data scientist and ML engineer',
      skills: ['Python', 'TensorFlow'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-12T14:30:00Z',
  },
  {
    _id: '3',
    title: 'Blockchain Voting System',
    description: 'Secure, transparent voting system built on Ethereum. Features smart contracts for vote validation and immutable record keeping.',
    technologies: ['Solidity', 'Web3.js', 'React', 'Ethereum', 'IPFS'],
    githubUrl: 'https://github.com/tomanderson/blockchain-voting',
    imageUrl: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '9',
      username: 'tomanderson',
      email: 'tom@example.com',
      fullName: 'Tom Anderson',
      bio: 'Blockchain developer',
      skills: ['Solidity', 'Web3'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-10T11:15:00Z',
  },
  {
    _id: '4',
    title: 'Real-time Chat Application',
    description: 'Scalable chat application with real-time messaging, file sharing, and video calls. Built with modern web technologies.',
    technologies: ['React', 'Socket.io', 'Node.js', 'Redis', 'WebRTC'],
    githubUrl: 'https://github.com/sarahwilson/realtime-chat',
    liveUrl: 'https://chat-app-demo.netlify.app',
    imageUrl: 'https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '4',
      username: 'sarahwilson',
      email: 'sarah@example.com',
      fullName: 'Sarah Wilson',
      bio: 'Mobile app developer',
      skills: ['React Native', 'Flutter'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-08T16:20:00Z',
  },
  {
    _id: '5',
    title: 'Kubernetes Dashboard',
    description: 'Custom Kubernetes dashboard for monitoring cluster health, managing deployments, and visualizing resource usage.',
    technologies: ['Go', 'React', 'Kubernetes', 'Prometheus', 'Grafana'],
    githubUrl: 'https://github.com/alexchen/k8s-dashboard',
    imageUrl: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '5',
      username: 'alexchen',
      email: 'alex@example.com',
      fullName: 'Alex Chen',
      bio: 'DevOps engineer',
      skills: ['AWS', 'Terraform'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-06T13:45:00Z',
  },
  {
    _id: '6',
    title: 'Mobile Fitness Tracker',
    description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics. Features social challenges and progress sharing.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'SQLite', 'REST API'],
    githubUrl: 'https://github.com/davidkim/fitness-tracker',
    imageUrl: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '7',
      username: 'davidkim',
      email: 'david@example.com',
      fullName: 'David Kim',
      bio: 'Game developer',
      skills: ['Unity', 'C#'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-04T10:30:00Z',
  },
  {
    _id: '7',
    title: 'E-Commerce Platform',
    description: 'A scalable e-commerce platform with product management, shopping cart, and payment integration. Built with Next.js, Express, and PostgreSQL.',
    technologies: ['Next.js', 'Express', 'PostgreSQL', 'Stripe', 'Redux'],
    githubUrl: 'https://github.com/janedoe/ecommerce-platform',
    liveUrl: 'https://ecommerce-platform.com',
    imageUrl: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '8',
      username: 'janedoe',
      email: 'jane@example.com',
      fullName: 'Jane Doe',
      bio: 'Full-stack engineer',
      skills: ['Next.js', 'Express'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-03T09:00:00Z',
  },
  {
    _id: '8',
    title: 'SaaS Analytics Dashboard',
    description: 'A SaaS dashboard for business analytics with user authentication, multi-tenancy, and real-time charts. Built with React, NestJS, and MongoDB.',
    technologies: ['React', 'NestJS', 'MongoDB', 'Chart.js', 'JWT'],
    githubUrl: 'https://github.com/robertlee/saas-dashboard',
    liveUrl: 'https://saas-dashboard.com',
    imageUrl: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '10',
      username: 'robertlee',
      email: 'robert@example.com',
      fullName: 'Robert Lee',
      bio: 'SaaS architect',
      skills: ['NestJS', 'MongoDB'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-02T12:00:00Z',
  },
  {
    _id: '9',
    title: 'Real-time Collaboration Tool',
    description: 'A collaborative document editor with real-time sync and user presence. Built with React, Node.js, WebSockets, and Redis.',
    technologies: ['React', 'Node.js', 'WebSockets', 'Redis', 'Quill.js'],
    githubUrl: 'https://github.com/annasmith/collab-tool',
    liveUrl: 'https://collab-tool.com',
    imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '11',
      username: 'annasmith',
      email: 'anna@example.com',
      fullName: 'Anna Smith',
      bio: 'Realtime systems engineer',
      skills: ['WebSockets', 'Redis'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2024-01-01T15:00:00Z',
  },
  {
    _id: '10',
    title: 'API Gateway for Microservices',
    description: 'A Node.js-based API gateway for managing and securing microservices, with rate limiting and JWT authentication.',
    technologies: ['Node.js', 'Express', 'JWT', 'Nginx', 'Docker'],
    githubUrl: 'https://github.com/markbrown/api-gateway',
    imageUrl: 'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '12',
      username: 'markbrown',
      email: 'mark@example.com',
      fullName: 'Mark Brown',
      bio: 'Microservices specialist',
      skills: ['Node.js', 'Nginx'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-30T10:00:00Z',
  },
  {
    _id: '11',
    title: 'Personal Portfolio & Blog',
    description: 'A developer portfolio and blog platform with markdown support, SEO, and dark mode. Built with Gatsby and GraphQL.',
    technologies: ['Gatsby', 'GraphQL', 'Styled Components', 'Netlify'],
    githubUrl: 'https://github.com/lisawhite/portfolio-blog',
    liveUrl: 'https://lisawhite.dev',
    imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '13',
      username: 'lisawhite',
      email: 'lisa@example.com',
      fullName: 'Lisa White',
      bio: 'Frontend developer',
      skills: ['Gatsby', 'GraphQL'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-28T09:00:00Z',
  },
  {
    _id: '12',
    title: 'DevOps Automation Scripts',
    description: 'A collection of scripts and tools for automating CI/CD pipelines, infrastructure provisioning, and monitoring.',
    technologies: ['Bash', 'Terraform', 'GitHub Actions', 'AWS', 'Prometheus'],
    githubUrl: 'https://github.com/stevejohnson/devops-scripts',
    imageUrl: 'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '14',
      username: 'stevejohnson',
      email: 'steve@example.com',
      fullName: 'Steve Johnson',
      bio: 'DevOps & cloud engineer',
      skills: ['Terraform', 'AWS'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-25T08:00:00Z',
  },
  {
    _id: '13',
    title: 'Data Visualization Dashboard',
    description: 'A dashboard for visualizing business KPIs with interactive charts and exportable reports. Built with React, D3.js, and Node.js.',
    technologies: ['React', 'D3.js', 'Node.js', 'CSV', 'Jest'],
    githubUrl: 'https://github.com/paulgreen/data-viz-dashboard',
    liveUrl: 'https://dataviz-dashboard.com',
    imageUrl: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '15',
      username: 'paulgreen',
      email: 'paul@example.com',
      fullName: 'Paul Green',
      bio: 'Data engineer',
      skills: ['D3.js', 'Node.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-20T07:00:00Z',
  },
  {
    _id: '14',
    title: 'Learning Management System (LMS)',
    description: 'A platform for online courses, quizzes, and student progress tracking. Built with Angular, NestJS, and PostgreSQL.',
    technologies: ['Angular', 'NestJS', 'PostgreSQL', 'TypeORM', 'JWT'],
    githubUrl: 'https://github.com/oliviamartin/lms-platform',
    liveUrl: 'https://lms-platform.com',
    imageUrl: 'https://images.pexels.com/photos/256401/pexels-photo-256401.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '16',
      username: 'oliviamartin',
      email: 'olivia@example.com',
      fullName: 'Olivia Martin',
      bio: 'EdTech developer',
      skills: ['Angular', 'NestJS'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-18T10:00:00Z',
  },
  {
    _id: '15',
    title: 'IoT Device Dashboard',
    description: 'Monitor and control IoT devices in real time. Features MQTT integration and device analytics.',
    technologies: ['Vue.js', 'Node.js', 'MQTT', 'MongoDB', 'Socket.io'],
    githubUrl: 'https://github.com/kevinliu/iot-dashboard',
    liveUrl: 'https://iot-dashboard.com',
    imageUrl: 'https://images.pexels.com/photos/256369/pexels-photo-256369.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '17',
      username: 'kevinliu',
      email: 'kevin@example.com',
      fullName: 'Kevin Liu',
      bio: 'IoT & hardware engineer',
      skills: ['MQTT', 'Node.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-15T09:00:00Z',
  },
  {
    _id: '16',
    title: 'Video Streaming Platform',
    description: 'A scalable video streaming service with adaptive bitrate and live chat. Built with React, Node.js, and AWS.',
    technologies: ['React', 'Node.js', 'AWS', 'FFmpeg', 'WebSockets'],
    githubUrl: 'https://github.com/sofiagarcia/video-streaming',
    liveUrl: 'https://video-streaming.com',
    imageUrl: 'https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '18',
      username: 'sofiagarcia',
      email: 'sofia@example.com',
      fullName: 'Sofia Garcia',
      bio: 'Media platform engineer',
      skills: ['AWS', 'FFmpeg'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-10T11:00:00Z',
  },
  {
    _id: '17',
    title: 'Job Board Platform',
    description: 'A job board for tech professionals with advanced search, company profiles, and application tracking.',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/benjaminscott/job-board',
    liveUrl: 'https://job-board.com',
    imageUrl: 'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '19',
      username: 'benjaminscott',
      email: 'benjamin@example.com',
      fullName: 'Benjamin Scott',
      bio: 'Full-stack developer',
      skills: ['Next.js', 'Prisma'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-08T13:00:00Z',
  },
  {
    _id: '18',
    title: 'Travel Booking App',
    description: 'Book flights, hotels, and tours with real-time availability and payment integration. Built with React Native and Firebase.',
    technologies: ['React Native', 'Firebase', 'Google Maps API', 'Stripe'],
    githubUrl: 'https://github.com/ashleywong/travel-booking',
    liveUrl: 'https://travel-booking.com',
    imageUrl: 'https://images.pexels.com/photos/21014/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '20',
      username: 'ashleywong',
      email: 'ashley@example.com',
      fullName: 'Ashley Wong',
      bio: 'Mobile app developer',
      skills: ['React Native', 'Firebase'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-05T14:00:00Z',
  },
  {
    _id: '19',
    title: 'Fintech Expense Tracker',
    description: 'A secure app for tracking expenses, budgets, and financial goals. Features bank integration and data visualization.',
    technologies: ['Vue.js', 'Node.js', 'Plaid API', 'Chart.js', 'MongoDB'],
    githubUrl: 'https://github.com/harryclark/fintech-tracker',
    liveUrl: 'https://fintech-tracker.com',
    imageUrl: 'https://images.pexels.com/photos/210990/pexels-photo-210990.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '21',
      username: 'harryclark',
      email: 'harry@example.com',
      fullName: 'Harry Clark',
      bio: 'Fintech developer',
      skills: ['Plaid API', 'Vue.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-02T16:00:00Z',
  },
  {
    _id: '20',
    title: 'Healthcare Patient Portal',
    description: 'A HIPAA-compliant portal for patients to view records, book appointments, and message providers. Built with Django and React.',
    technologies: ['Django', 'React', 'PostgreSQL', 'Docker', 'Twilio'],
    githubUrl: 'https://github.com/emmaroberts/healthcare-portal',
    liveUrl: 'https://healthcare-portal.com',
    imageUrl: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '22',
      username: 'emmaroberts',
      email: 'emma@example.com',
      fullName: 'Emma Roberts',
      bio: 'Healthcare software engineer',
      skills: ['Django', 'Twilio'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-12-01T18:00:00Z',
  },
  {
    _id: '21',
    title: 'Serverless Event Processing Platform',
    description: 'A scalable event-driven platform using AWS Lambda, API Gateway, and DynamoDB for real-time data processing.',
    technologies: ['AWS', 'Node.js', 'REST API', 'Docker', 'Terraform'],
    githubUrl: 'https://github.com/alex/serverless-events',
    liveUrl: 'https://serverless-events.com',
    imageUrl: 'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '23',
      username: 'alex',
      email: 'alex@serverless.com',
      fullName: 'Alex Serverless',
      bio: 'Cloud Architect',
      skills: ['AWS', 'Terraform'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-30T10:00:00Z',
  },
  {
    _id: '22',
    title: 'AI Chatbot Platform',
    description: 'A platform for building and deploying AI-powered chatbots using FastAPI, TensorFlow, and React.',
    technologies: ['Python', 'FastAPI', 'TensorFlow', 'React', 'Docker'],
    githubUrl: 'https://github.com/beth/chatbot-platform',
    liveUrl: 'https://chatbot-platform.com',
    imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '24',
      username: 'beth',
      email: 'beth@ai.com',
      fullName: 'Beth AI',
      bio: 'AI Engineer',
      skills: ['Python', 'TensorFlow'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-29T09:00:00Z',
  },
  {
    _id: '23',
    title: 'Blockchain NFT Marketplace',
    description: 'A decentralized NFT marketplace built on Ethereum with Solidity smart contracts and IPFS storage.',
    technologies: ['Ethereum', 'Solidity', 'Web3.js', 'IPFS', 'React'],
    githubUrl: 'https://github.com/charlie/nft-marketplace',
    liveUrl: 'https://nft-marketplace.com',
    imageUrl: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '25',
      username: 'charlie',
      email: 'charlie@blockchain.com',
      fullName: 'Charlie Chain',
      bio: 'Blockchain Developer',
      skills: ['Solidity', 'Web3.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-28T08:00:00Z',
  },
  {
    _id: '24',
    title: 'DevOps Monitoring Suite',
    description: 'A monitoring suite for Kubernetes clusters using Prometheus, Grafana, and custom Bash scripts.',
    technologies: ['Kubernetes', 'Prometheus', 'Grafana', 'Bash', 'Go'],
    githubUrl: 'https://github.com/dana/devops-monitoring',
    imageUrl: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '26',
      username: 'dana',
      email: 'dana@devops.com',
      fullName: 'Dana Ops',
      bio: 'DevOps Engineer',
      skills: ['Kubernetes', 'Prometheus'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-27T07:00:00Z',
  },
  {
    _id: '25',
    title: 'Realtime Stock Trading App',
    description: 'A real-time stock trading platform with live data, charting, and notifications. Built with React, WebSockets, D3.js, and Node.js.',
    technologies: ['React', 'WebSockets', 'D3.js', 'Node.js', 'Jest'],
    githubUrl: 'https://github.com/erin/stock-trader',
    liveUrl: 'https://stock-trader.com',
    imageUrl: 'https://images.pexels.com/photos/210990/pexels-photo-210990.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '27',
      username: 'erin',
      email: 'erin@stocks.com',
      fullName: 'Erin Trader',
      bio: 'Fintech Developer',
      skills: ['React', 'D3.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-26T06:00:00Z',
  },
  {
    _id: '26',
    title: 'Mobile Fitness Social Network',
    description: 'A cross-platform fitness social network with real-time chat, leaderboards, and geolocation. Built with Flutter, Firebase, and Google Maps API.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Google Maps API', 'Socket.io'],
    githubUrl: 'https://github.com/frank/fitness-social',
    liveUrl: 'https://fitness-social.com',
    imageUrl: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '28',
      username: 'frank',
      email: 'frank@fitness.com',
      fullName: 'Frank Fit',
      bio: 'Mobile Developer',
      skills: ['Flutter', 'Firebase'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-25T05:00:00Z',
  },
  {
    _id: '27',
    title: 'Open Source CMS',
    description: 'A customizable CMS with markdown support, GraphQL API, and static site generation. Built with Gatsby, GraphQL, and Netlify.',
    technologies: ['Gatsby', 'GraphQL', 'Netlify', 'Styled Components', 'TypeScript'],
    githubUrl: 'https://github.com/gina/open-cms',
    liveUrl: 'https://open-cms.com',
    imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '29',
      username: 'gina',
      email: 'gina@cms.com',
      fullName: 'Gina Content',
      bio: 'Frontend Developer',
      skills: ['Gatsby', 'GraphQL'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-24T04:00:00Z',
  },
  {
    _id: '28',
    title: 'IoT Smart Home Dashboard',
    description: 'A dashboard for managing smart home devices, with MQTT, Vue.js, and Node.js integration.',
    technologies: ['Vue.js', 'MQTT', 'Node.js', 'Redis', 'Tailwind CSS'],
    githubUrl: 'https://github.com/harry/smart-home',
    liveUrl: 'https://smart-home.com',
    imageUrl: 'https://images.pexels.com/photos/256369/pexels-photo-256369.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '30',
      username: 'harry',
      email: 'harry@iot.com',
      fullName: 'Harry IoT',
      bio: 'IoT Engineer',
      skills: ['MQTT', 'Node.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-23T03:00:00Z',
  },
  {
    _id: '29',
    title: 'Travel Planner & Booking',
    description: 'A travel planning and booking platform with Stripe payments, PostgreSQL, and Next.js.',
    technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Redux', 'TypeORM'],
    githubUrl: 'https://github.com/irene/travel-planner',
    liveUrl: 'https://travel-planner.com',
    imageUrl: 'https://images.pexels.com/photos/21014/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '31',
      username: 'irene',
      email: 'irene@travel.com',
      fullName: 'Irene Travel',
      bio: 'Full Stack Developer',
      skills: ['Next.js', 'Stripe'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-22T02:00:00Z',
  },
  {
    _id: '30',
    title: 'Healthcare Telemedicine Portal',
    description: 'A telemedicine portal with video calls, appointment booking, and Twilio integration. Built with Django, React, and WebRTC.',
    technologies: ['Django', 'React', 'WebRTC', 'Twilio', 'Docker'],
    githubUrl: 'https://github.com/jack/telemedicine',
    liveUrl: 'https://telemedicine.com',
    imageUrl: 'https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '32',
      username: 'jack',
      email: 'jack@health.com',
      fullName: 'Jack Health',
      bio: 'Healthcare Engineer',
      skills: ['Django', 'Twilio'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-21T01:00:00Z',
  },
  {
    _id: '31',
    title: 'Open Data CSV Explorer',
    description: 'A web app for exploring, filtering, and visualizing open data CSV files. Built with Angular, Chart.js, and Node.js.',
    technologies: ['Angular', 'Chart.js', 'CSV', 'Node.js', 'Express'],
    githubUrl: 'https://github.com/kate/csv-explorer',
    liveUrl: 'https://csv-explorer.com',
    imageUrl: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '33',
      username: 'kate',
      email: 'kate@data.com',
      fullName: 'Kate Data',
      bio: 'Data Engineer',
      skills: ['Angular', 'Chart.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-20T00:00:00Z',
  },
  {
    _id: '32',
    title: 'Microservices API Gateway',
    description: 'A secure API gateway for microservices with JWT authentication, Nginx, and monitoring.',
    technologies: ['Node.js', 'Express', 'JWT', 'Nginx', 'Prometheus'],
    githubUrl: 'https://github.com/luke/api-gateway',
    imageUrl: 'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '34',
      username: 'luke',
      email: 'luke@micro.com',
      fullName: 'Luke Micro',
      bio: 'Microservices Architect',
      skills: ['Node.js', 'Nginx'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-19T23:00:00Z',
  },
  {
    _id: '33',
    title: 'Education Video Streaming',
    description: 'A video streaming platform for online education with FFmpeg, React, and AWS.',
    technologies: ['React', 'FFmpeg', 'AWS', 'TypeScript', 'Redux'],
    githubUrl: 'https://github.com/mia/edu-stream',
    liveUrl: 'https://edu-stream.com',
    imageUrl: 'https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '35',
      username: 'mia',
      email: 'mia@edu.com',
      fullName: 'Mia Edu',
      bio: 'EdTech Engineer',
      skills: ['React', 'FFmpeg'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-18T22:00:00Z',
  },
  {
    _id: '34',
    title: 'Personal Finance Dashboard',
    description: 'A dashboard for tracking personal finances, budgets, and investments. Built with Vue.js, Plaid API, and Chart.js.',
    technologies: ['Vue.js', 'Plaid API', 'Chart.js', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/nina/finance-dashboard',
    liveUrl: 'https://finance-dashboard.com',
    imageUrl: 'https://images.pexels.com/photos/210990/pexels-photo-210990.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '36',
      username: 'nina',
      email: 'nina@finance.com',
      fullName: 'Nina Finance',
      bio: 'Fintech Developer',
      skills: ['Vue.js', 'Plaid API'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-17T21:00:00Z',
  },
  {
    _id: '35',
    title: 'Collaborative Markdown Editor',
    description: 'A real-time collaborative markdown editor with Quill.js, React, and WebSockets.',
    technologies: ['React', 'Quill.js', 'WebSockets', 'Node.js', 'Redis'],
    githubUrl: 'https://github.com/oliver/markdown-collab',
    liveUrl: 'https://markdown-collab.com',
    imageUrl: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '37',
      username: 'oliver',
      email: 'oliver@collab.com',
      fullName: 'Oliver Collab',
      bio: 'Realtime Engineer',
      skills: ['React', 'Quill.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-16T20:00:00Z',
  },
  {
    _id: '36',
    title: 'CI/CD Automation Platform',
    description: 'A platform for automating CI/CD pipelines using GitHub Actions, Docker, and Bash scripts.',
    technologies: ['GitHub Actions', 'Docker', 'Bash', 'Node.js', 'TypeScript'],
    githubUrl: 'https://github.com/peter/cicd-platform',
    imageUrl: 'https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '38',
      username: 'peter',
      email: 'peter@cicd.com',
      fullName: 'Peter Pipeline',
      bio: 'DevOps Engineer',
      skills: ['GitHub Actions', 'Docker'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-15T19:00:00Z',
  },
  {
    _id: '37',
    title: 'Kubernetes Cost Optimizer',
    description: 'A tool for optimizing Kubernetes cluster costs using Go, Prometheus, and Grafana.',
    technologies: ['Kubernetes', 'Go', 'Prometheus', 'Grafana', 'Docker'],
    githubUrl: 'https://github.com/paula/k8s-cost-optimizer',
    imageUrl: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '39',
      username: 'paula',
      email: 'paula@k8s.com',
      fullName: 'Paula Kube',
      bio: 'Cloud Engineer',
      skills: ['Kubernetes', 'Go'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-14T18:00:00Z',
  },
  {
    _id: '38',
    title: 'Angular E-Commerce Admin',
    description: 'An admin dashboard for e-commerce with Angular, NestJS, and PostgreSQL.',
    technologies: ['Angular', 'NestJS', 'PostgreSQL', 'TypeORM', 'Tailwind CSS'],
    githubUrl: 'https://github.com/steven/ecommerce-admin',
    liveUrl: 'https://ecommerce-admin.com',
    imageUrl: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '40',
      username: 'steven',
      email: 'steven@ecommerce.com',
      fullName: 'Steven Admin',
      bio: 'Full Stack Developer',
      skills: ['Angular', 'NestJS'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-13T17:00:00Z',
  },
  {
    _id: '39',
    title: 'Serverless Image Processor',
    description: 'A serverless image processing pipeline using AWS Lambda, FFmpeg, and S3.',
    technologies: ['AWS', 'FFmpeg', 'Docker', 'Node.js', 'TypeScript'],
    githubUrl: 'https://github.com/zoe/image-processor',
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '41',
      username: 'zoe',
      email: 'zoe@images.com',
      fullName: 'Zoe Image',
      bio: 'Cloud Engineer',
      skills: ['AWS', 'FFmpeg'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-12T16:00:00Z',
  },
  {
    _id: '40',
    title: 'Realtime Multiplayer Game Backend',
    description: 'A backend for real-time multiplayer games using Go, Redis, and WebSockets.',
    technologies: ['Go', 'Redis', 'WebSockets', 'Docker', 'Jest'],
    githubUrl: 'https://github.com/yuri/game-backend',
    imageUrl: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '42',
      username: 'yuri',
      email: 'yuri@games.com',
      fullName: 'Yuri Game',
      bio: 'Backend Engineer',
      skills: ['Go', 'Redis'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-11T15:00:00Z',
  },
  {
    _id: '41',
    title: 'Serverless Blog Platform',
    description: 'A blog platform using serverless functions, Next.js, and MongoDB. Features markdown support and static site generation.',
    technologies: ['Next.js', 'MongoDB', 'Vercel', 'TypeScript', 'Styled Components'],
    githubUrl: 'https://github.com/avery/serverless-blog',
    liveUrl: 'https://serverless-blog.com',
    imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '43',
      username: 'averysmith',
      email: 'avery@blog.com',
      fullName: 'Avery Smith',
      bio: 'Serverless Enthusiast',
      skills: ['Next.js', 'Vercel'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-10T14:00:00Z',
  },
  {
    _id: '42',
    title: 'Realtime IoT Fleet Manager',
    description: 'Manage and monitor a fleet of IoT devices in real time. Built with Angular, MQTT, and PostgreSQL.',
    technologies: ['Angular', 'MQTT', 'PostgreSQL', 'NestJS', 'Redis'],
    githubUrl: 'https://github.com/leo/iot-fleet',
    liveUrl: 'https://iot-fleet.com',
    imageUrl: 'https://images.pexels.com/photos/256369/pexels-photo-256369.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '44',
      username: 'leowalker',
      email: 'leo@iot.com',
      fullName: 'Leo Walker',
      bio: 'IoT Fleet Specialist',
      skills: ['Angular', 'MQTT'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-09T13:00:00Z',
  },
  {
    _id: '43',
    title: 'Fintech Microservices Suite',
    description: 'A suite of microservices for fintech apps, including payments, analytics, and notifications. Built with Go, gRPC, and Docker.',
    technologies: ['Go', 'Docker', 'PostgreSQL', 'Prometheus', 'gRPC'],
    githubUrl: 'https://github.com/zoe/fintech-microservices',
    imageUrl: 'https://images.pexels.com/photos/210990/pexels-photo-210990.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '45',
      username: 'zoewilson',
      email: 'zoe@fintech.com',
      fullName: 'Zoe Wilson',
      bio: 'Fintech Microservices Engineer',
      skills: ['Go', 'gRPC'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-08T12:00:00Z',
  },
  {
    _id: '44',
    title: 'AI-Powered Resume Builder',
    description: 'A resume builder that uses AI to suggest improvements and optimize for ATS. Built with React, FastAPI, and TensorFlow.',
    technologies: ['React', 'FastAPI', 'TensorFlow', 'TypeScript', 'Redux'],
    githubUrl: 'https://github.com/raj/ai-resume',
    liveUrl: 'https://ai-resume.com',
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '46',
      username: 'rajpatel',
      email: 'raj@ai.com',
      fullName: 'Raj Patel',
      bio: 'AI Resume Expert',
      skills: ['FastAPI', 'TensorFlow'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-07T11:00:00Z',
  },
  {
    _id: '45',
    title: 'Open Source DevOps Toolkit',
    description: 'A toolkit of open source DevOps scripts and dashboards for cloud automation. Built with Bash, Terraform, and GitHub Actions.',
    technologies: ['Bash', 'Terraform', 'GitHub Actions', 'AWS', 'Prometheus'],
    githubUrl: 'https://github.com/olga/devops-toolkit',
    imageUrl: 'https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: {
      _id: '47',
      username: 'olgakuznetsova',
      email: 'olga@devops.com',
      fullName: 'Olga Kuznetsova',
      bio: 'DevOps Automation Engineer',
      skills: ['Bash', 'Terraform'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    createdAt: '2023-11-06T10:00:00Z',
  },
];

export const Projects: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedTech, setSelectedTech] = React.useState<string[]>([]);

  const allTechnologies = Array.from(
    new Set(mockProjects.flatMap(project => project.technologies))
  ).sort();

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.author.fullName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTech = selectedTech.length === 0 || 
                       selectedTech.some(tech => project.technologies.includes(tech));
    
    return matchesSearch && matchesTech;
  });

  const toggleTechnology = (tech: string) => {
    setSelectedTech(prev => 
      prev.includes(tech) 
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Projects</h1>
        <p className="text-gray-600">Explore amazing projects built by the developer community</p>
        <div className="mt-4 text-sm text-gray-500">
          Showing {filteredProjects.length} of {mockProjects.length} projects
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search projects by title, description, or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Technology Filter */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Filter by technology:</h3>
          <div className="flex flex-wrap gap-2">
            {allTechnologies.map(tech => (
              <button
                key={tech}
                onClick={() => toggleTechnology(tech)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedTech.includes(tech)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
          {selectedTech.length > 0 && (
            <button
              onClick={() => setSelectedTech([])}
              className="mt-2 text-sm text-primary-600 hover:text-primary-700"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <div key={project._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Project Image */}
            <div className="h-48 bg-gray-200 overflow-hidden">
              <img
                src={project.imageUrl || 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800'}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              {/* Project Header */}
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-3">{project.description}</p>
              </div>

              {/* Author */}
              <div className="flex items-center space-x-2 mb-4">
                <img
                  src={project.author.avatar || `https://ui-avatars.com/api/?name=${project.author.fullName}&background=3b82f6&color=fff`}
                  alt={project.author.fullName}
                  className="h-6 w-6 rounded-full"
                />
                <span className="text-sm text-gray-600">by {project.author.fullName}</span>
              </div>

              {/* Technologies */}
              <div className="mb-4">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 4).map(tech => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      <span className="text-sm">Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span className="text-sm">Live</span>
                    </a>
                  )}
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedTech([]);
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
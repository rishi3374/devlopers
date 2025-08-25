import { Post, User } from '../types';

// Random user data for generating posts
const randomUsers: Omit<User, '_id'>[] = [
  {
    username: 'alexdev',
    email: 'alex@dev.com',
    fullName: 'Alex Developer',
    bio: 'Full-stack developer passionate about clean code',
    skills: ['React', 'Node.js', 'TypeScript', 'MongoDB'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'sarahcoder',
    email: 'sarah@code.com',
    fullName: 'Sarah Coder',
    bio: 'Frontend specialist and UI/UX enthusiast',
    skills: ['React', 'Vue.js', 'CSS', 'Design Systems'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'mikebackend',
    email: 'mike@backend.com',
    fullName: 'Mike Backend',
    bio: 'Backend engineer focused on scalability',
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'emilyai',
    email: 'emily@ai.com',
    fullName: 'Emily AI',
    bio: 'Machine learning engineer and data scientist',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'daviddevops',
    email: 'david@devops.com',
    fullName: 'David DevOps',
    bio: 'DevOps engineer and cloud architect',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'lisamobile',
    email: 'lisa@mobile.com',
    fullName: 'Lisa Mobile',
    bio: 'Mobile app developer for iOS and Android',
    skills: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'tomblockchain',
    email: 'tom@blockchain.com',
    fullName: 'Tom Blockchain',
    bio: 'Blockchain developer and Web3 enthusiast',
    skills: ['Solidity', 'Ethereum', 'Web3.js', 'Smart Contracts'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'jessicagame',
    email: 'jessica@game.com',
    fullName: 'Jessica Game',
    bio: 'Game developer and graphics programmer',
    skills: ['Unity', 'C#', 'Unreal Engine', '3D Graphics'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'kevindata',
    email: 'kevin@data.com',
    fullName: 'Kevin Data',
    bio: 'Data engineer and database specialist',
    skills: ['SQL', 'PostgreSQL', 'MongoDB', 'Data Pipelines'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
  {
    username: 'rachelsecurity',
    email: 'rachel@security.com',
    fullName: 'Rachel Security',
    bio: 'Cybersecurity specialist and ethical hacker',
    skills: ['Penetration Testing', 'Python', 'Network Security', 'Cryptography'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  },
];

// Random content snippets
const randomContents = [
  'Just built an amazing React component with TypeScript! Here\'s a clean way to handle form validation:',
  'Working on a new design system for our company. The focus on accessibility and consistent spacing has been a game-changer! 🎨',
  'Just deployed a multi-region Kubernetes cluster with Terraform! Here\'s the infrastructure setup that saved us hours:',
  'Excited to share my latest machine learning model! Achieved 94% accuracy on the test dataset.',
  'Security tip of the day! 🔒 Always validate and sanitize user input. Here\'s a Python function:',
  'Just launched my first Flutter app on both iOS and Android! 🚀 Here\'s a custom widget:',
  'Performance matters! Just optimized a critical path and reduced execution time by 60%.',
  'Database optimization tip! 🗄️ Just improved query performance by 10x with proper indexing.',
  'Documentation is code! 📝 Just finished writing comprehensive API docs for our new service.',
  'Working on a new indie game! Just implemented a smooth camera follow system in Unity.',
  'Just contributed to an open source project! Here\'s a clean way to handle background jobs:',
  'Built a payment microservice! Here\'s a simple gRPC service definition:',
  'Launched an AI-powered resume builder! Here\'s a FastAPI endpoint:',
  'Automated our CI/CD pipeline! Here\'s a snippet for running tests on every push:',
  'Deployed a real-time IoT dashboard! Here\'s a quick example:',
];

// Random code snippets
const randomCodeSnippets = [
  {
    code: `const useFormValidation = (initialState: any, validate: (values: any) => any) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };
  
  const handleSubmit = (callback: () => void) => (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length === 0) {
      callback();
    }
  };
  
  return { values, errors, handleChange, handleSubmit };
};`,
    language: 'typescript',
  },
  {
    code: `resource "aws_eks_cluster" "main" {
  name     = var.cluster_name
  role_arn = aws_iam_role.cluster.arn
  version  = "1.28"

  vpc_config {
    subnet_ids              = var.subnet_ids
    endpoint_private_access = true
    endpoint_public_access  = true
    public_access_cidrs     = ["0.0.0.0/0"]
  }

  enabled_cluster_log_types = ["api", "audit", "authenticator"]

  depends_on = [
    aws_iam_role_policy_attachment.cluster_AmazonEKSClusterPolicy,
  ]

  tags = var.tags
}`,
    language: 'hcl',
  },
  {
    code: `import tensorflow as tf
from tensorflow.keras import layers, models

def create_cnn_model(input_shape, num_classes):
    model = models.Sequential([
        layers.Conv2D(32, (3, 3), activation='relu', input_shape=input_shape),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(128, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Flatten(),
        layers.Dropout(0.5),
        layers.Dense(512, activation='relu'),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model`,
    language: 'python',
  },
  {
    code: `import re
import html
from typing import Optional

def sanitize_user_input(
    user_input: str, 
    max_length: int = 1000,
    allow_html: bool = False
) -> Optional[str]:
    """
    Sanitize user input to prevent XSS and injection attacks
    """
    if not user_input or not isinstance(user_input, str):
        return None
    
    # Remove null bytes and control characters
    sanitized = re.sub(r'[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]', '', user_input)
    
    # Limit length
    if len(sanitized) > max_length:
        sanitized = sanitized[:max_length]
    
    # HTML escape if HTML not allowed
    if not allow_html:
        sanitized = html.escape(sanitized)
    
    return sanitized.strip()`,
    language: 'python',
  },
  {
    code: `import 'package:flutter/material.dart';

class AnimatedCard extends StatefulWidget {
  final Widget child;
  final Duration duration;
  final Curve curve;
  
  const AnimatedCard({
    Key? key,
    required this.child,
    this.duration = const Duration(milliseconds: 300),
    this.curve = Curves.easeInOut,
  }) : super(key: key);

  @override
  _AnimatedCardState createState() => _AnimatedCardState();
}

class _AnimatedCardState extends State<AnimatedCard>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _scaleAnimation;
  late Animation<double> _opacityAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: widget.duration,
      vsync: this,
    );
    
    _scaleAnimation = Tween<double>(
      begin: 0.8,
      end: 1.0,
    ).animate(CurvedAnimation(
      parent: _controller,
      curve: widget.curve,
    ));
    
    _controller.forward();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, child) {
        return Transform.scale(
          scale: _scaleAnimation.value,
          child: widget.child,
        );
      },
    );
  }
}`,
    language: 'dart',
  },
  {
    code: `#include <immintrin.h>
#include <vector>

// Optimized vector addition using AVX2
void vectorAdd_AVX2(const float* a, const float* b, float* result, size_t size) {
    const size_t simd_size = 8; // AVX2 processes 8 floats at once
    const size_t simd_end = (size / simd_size) * simd_size;
    
    // Process 8 elements at a time using SIMD
    for (size_t i = 0; i < simd_end; i += simd_size) {
        __m256 va = _mm256_load_ps(&a[i]);
        __m256 vb = _mm256_load_ps(&b[i]);
        __m256 vresult = _mm256_add_ps(va, vb);
        _mm256_store_ps(&result[i], vresult);
    }
    
    // Handle remaining elements
    for (size_t i = simd_end; i < size; ++i) {
        result[i] = a[i] + b[i];
    }
}`,
    language: 'cpp',
  },
  {
    code: `/**
 * @api {post} /api/users Create User
 * @apiName CreateUser
 * @apiGroup Users
 * @apiVersion 1.0.0
 * 
 * @apiDescription Creates a new user account with the provided information.
 * 
 * @apiParam {String} email User's email address (must be unique)
 * @apiParam {String} password User's password (min 8 characters)
 * @apiParam {String} fullName User's full name
 * 
 * @apiSuccess {String} id User's unique identifier
 * @apiSuccess {String} email User's email
 * @apiSuccess {String} fullName User's full name
 */`,
    language: 'javascript',
  },
  {
    code: `-- Database optimization with proper indexing
CREATE INDEX CONCURRENTLY idx_users_created_status 
ON users(created_at, status) 
WHERE status = 'active';

CREATE INDEX CONCURRENTLY idx_posts_user_id 
ON posts(user_id);

-- Query performance improved from 2.5s to 0.25s!`,
    language: 'sql',
  },
  {
    code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NFTMarketplace is ERC721, Ownable {
    uint256 private _tokenIdCounter;
    uint256 public constant MAX_SUPPLY = 10000;
    uint256 public mintPrice = 0.05 ether;
    
    function mint(address to) public payable {
        require(_tokenIdCounter < MAX_SUPPLY, "Max supply reached");
        require(msg.value >= mintPrice, "Insufficient payment");
        
        uint256 tokenId = _tokenIdCounter;
        _tokenIdCounter++;
        
        _safeMint(to, tokenId);
    }
}`,
    language: 'solidity',
  },
  {
    code: `using UnityEngine;

public class SmoothCameraFollow : MonoBehaviour
{
    public Transform target;
    public Vector3 offset = new Vector3(0, 5, -10);
    public float smoothTime = 0.3f;
    
    private Vector3 velocity = Vector3.zero;
    
    void LateUpdate()
    {
        if (target == null) return;
        
        Vector3 targetPosition = target.position + offset;
        
        transform.position = Vector3.SmoothDamp(
            transform.position, 
            targetPosition, 
            ref velocity, 
            smoothTime
        );
        
        transform.LookAt(target);
    }
}`,
    language: 'csharp',
  },
];

// Random comment content
const randomComments = [
  'This is really clean! I love how you handled this.',
  'Great implementation! Have you considered adding more features?',
  'Impressive results! This looks very promising.',
  'Nice work! I\'ll definitely implement this in my next project.',
  'Excellent approach! The performance improvement is significant.',
  'This is super helpful! Thanks for sharing.',
  'Love the attention to detail! Great job.',
  'Have you tried using any alternative approaches?',
  'This is exactly what I needed! Perfect timing.',
  'Great optimization! The code is very readable.',
  'Awesome work! I\'m inspired to try something similar.',
  'This is a game-changer! Well done.',
  'Excellent documentation! Very clear and helpful.',
  'Great tip! I\'ll remember this for future projects.',
  'This is brilliant! I love the simplicity.',
];

// Generate a random date within the last 30 days
const getRandomDate = (): string => {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 30);
  const randomDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
  return randomDate.toISOString();
};

// Generate a random user
const getRandomUser = (): User => {
  const userTemplate = randomUsers[Math.floor(Math.random() * randomUsers.length)];
  return {
    ...userTemplate,
    _id: Math.random().toString(36).substr(2, 9),
  };
};

// Generate random comments
const generateRandomComments = (): Comment[] => {
  const numComments = Math.floor(Math.random() * 4); // 0-3 comments
  const comments: Comment[] = [];
  
  for (let i = 0; i < numComments; i++) {
    comments.push({
      _id: Math.random().toString(36).substr(2, 9),
      author: getRandomUser(),
      content: randomComments[Math.floor(Math.random() * randomComments.length)],
      createdAt: getRandomDate(),
    });
  }
  
  return comments;
};

// Generate random likes
const generateRandomLikes = (): string[] => {
  const numLikes = Math.floor(Math.random() * 20); // 0-19 likes
  const likes: string[] = [];
  
  for (let i = 0; i < numLikes; i++) {
    likes.push(Math.random().toString(36).substr(2, 9));
  }
  
  return likes;
};

// Generate a single random post
export const generateRandomPost = (): Post => {
  const hasCodeSnippet = Math.random() > 0.3; // 70% chance of having code
  const content = randomContents[Math.floor(Math.random() * randomContents.length)];
  const codeSnippet = hasCodeSnippet 
    ? randomCodeSnippets[Math.floor(Math.random() * randomCodeSnippets.length)]
    : undefined;
  
  return {
    _id: Math.random().toString(36).substr(2, 9),
    author: getRandomUser(),
    content,
    codeSnippet,
    likes: generateRandomLikes(),
    comments: generateRandomComments(),
    createdAt: getRandomDate(),
    updatedAt: getRandomDate(),
  };
};

// Generate multiple random posts
export const generateRandomPosts = (count: number = 20): Post[] => {
  const posts: Post[] = [];
  
  for (let i = 0; i < count; i++) {
    posts.push(generateRandomPost());
  }
  
  // Sort by creation date (newest first)
  return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

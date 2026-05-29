import { PrismaClient, UserRole, ChallengeDifficulty } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const adminPassword = await bcrypt.hash('admin123', 12);
  const userPassword = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@codehire.com' },
    update: {},
    create: {
      email: 'admin@codehire.com',
      passwordHash: adminPassword,
      name: 'Admin User',
      username: 'admin',
      role: UserRole.ADMIN,
      title: 'Platform Administrator',
      isActive: true,
    },
  });

  const recruiter = await prisma.user.upsert({
    where: { email: 'recruiter@google.com' },
    update: {},
    create: {
      email: 'recruiter@google.com',
      passwordHash: userPassword,
      name: 'Sarah Chen',
      username: 'sarahchen',
      role: UserRole.RECRUITER,
      title: 'Technical Recruiter',
      company: 'Google',
      isActive: true,
    },
  });

  const candidates = await Promise.all([
    prisma.user.upsert({
      where: { email: 'alice@example.com' },
      update: {},
      create: {
        email: 'alice@example.com', passwordHash: userPassword, name: 'Alice Johnson',
        username: 'alicej', role: UserRole.CANDIDATE, title: 'Full Stack Developer',
        bio: 'Passionate full stack developer with 5 years of experience.',
        githubUrl: 'https://github.com/alicej', linkedinUrl: 'https://linkedin.com/in/alicej',
      },
    }),
    prisma.user.upsert({
      where: { email: 'bob@example.com' },
      update: {},
      create: {
        email: 'bob@example.com', passwordHash: userPassword, name: 'Bob Smith',
        username: 'bobsmith', role: UserRole.CANDIDATE, title: 'Backend Engineer',
        bio: 'Backend engineer specializing in distributed systems.',
        githubUrl: 'https://github.com/bobsmith',
      },
    }),
    prisma.user.upsert({
      where: { email: 'charlie@example.com' },
      update: {},
      create: {
        email: 'charlie@example.com', passwordHash: userPassword, name: 'Charlie Brown',
        username: 'charlieb', role: UserRole.CANDIDATE, title: 'Frontend Developer',
      },
    }),
  ]);

  const challenges = await Promise.all([
    prisma.challenge.create({
      data: {
        title: 'Two Sum', slug: 'two-sum', difficulty: ChallengeDifficulty.EASY, category: 'Arrays',
        tags: ['arrays', 'hash-map'], points: 100, timeLimit: 2000, memoryLimit: 256, isPublished: true,
        createdById: admin.id,
        description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.`,
        testCases: {
          create: [
            { input: '[2,7,11,15]\n9', expectedOutput: '[0,1]', isSample: true, order: 0 },
            { input: '[3,2,4]\n6', expectedOutput: '[1,2]', isSample: true, order: 1 },
            { input: '[3,3]\n6', expectedOutput: '[0,1]', isSample: false, order: 2 },
          ],
        },
      },
    }),
    prisma.challenge.create({
      data: {
        title: 'Reverse String', slug: 'reverse-string', difficulty: ChallengeDifficulty.EASY, category: 'Strings',
        tags: ['strings', 'two-pointers'], points: 100, timeLimit: 1000, memoryLimit: 256, isPublished: true,
        createdById: admin.id,
        description: `Write a function that reverses a string. The input string is given as an array of characters s.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.`,
        testCases: {
          create: [
            { input: '["h","e","l","l","o"]', expectedOutput: '["o","l","l","e","h"]', isSample: true, order: 0 },
            { input: '["H","a","n","n","a","h"]', expectedOutput: '["h","a","n","n","a","H"]', isSample: true, order: 1 },
          ],
        },
      },
    }),
    prisma.challenge.create({
      data: {
        title: 'Valid Parentheses', slug: 'valid-parentheses', difficulty: ChallengeDifficulty.EASY, category: 'Stacks',
        tags: ['stacks', 'strings'], points: 150, timeLimit: 2000, memoryLimit: 256, isPublished: true,
        createdById: admin.id,
        description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.`,
        testCases: {
          create: [
            { input: '"()"', expectedOutput: 'true', isSample: true, order: 0 },
            { input: '"()[]{}"', expectedOutput: 'true', isSample: true, order: 1 },
            { input: '"(]"', expectedOutput: 'false', isSample: true, order: 2 },
          ],
        },
      },
    }),
    prisma.challenge.create({
      data: {
        title: 'LRU Cache', slug: 'lru-cache', difficulty: ChallengeDifficulty.MEDIUM, category: 'Design',
        tags: ['hash-map', 'linked-list', 'design'], points: 300, timeLimit: 3000, memoryLimit: 512, isPublished: true,
        createdById: admin.id,
        description: `Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.\n\nImplement the LRUCache class:\n- LRUCache(int capacity) Initialize the LRU cache with positive size capacity.\n- int get(int key) Return the value of the key if the key exists, otherwise return -1.\n- void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.`,
        testCases: {
          create: [
            { input: '["LRUCache","put","put","get","put","get","put","get","get","get"]\n[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]', expectedOutput: '[null,null,null,1,null,-1,null,-1,3,4]', isSample: true, order: 0 },
          ],
        },
      },
    }),
    prisma.challenge.create({
      data: {
        title: 'Merge Intervals', slug: 'merge-intervals', difficulty: ChallengeDifficulty.MEDIUM, category: 'Arrays',
        tags: ['arrays', 'sorting', 'intervals'], points: 300, timeLimit: 2000, memoryLimit: 256, isPublished: true,
        createdById: admin.id,
        description: `Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.`,
        testCases: {
          create: [
            { input: '[[1,3],[2,6],[8,10],[15,18]]', expectedOutput: '[[1,6],[8,10],[15,18]]', isSample: true, order: 0 },
            { input: '[[1,4],[4,5]]', expectedOutput: '[[1,5]]', isSample: true, order: 1 },
          ],
        },
      },
    }),
    prisma.challenge.create({
      data: {
        title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order', difficulty: ChallengeDifficulty.MEDIUM, category: 'Trees',
        tags: ['trees', 'bfs', 'binary-tree'], points: 300, timeLimit: 2000, memoryLimit: 256, isPublished: true,
        createdById: admin.id,
        description: `Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).`,
        testCases: {
          create: [
            { input: '[3,9,20,null,null,15,7]', expectedOutput: '[[3],[9,20],[15,7]]', isSample: true, order: 0 },
          ],
        },
      },
    }),
    prisma.challenge.create({
      data: {
        title: 'Minimum Path Sum', slug: 'minimum-path-sum', difficulty: ChallengeDifficulty.HARD, category: 'Dynamic Programming',
        tags: ['dynamic-programming', 'matrix'], points: 500, timeLimit: 3000, memoryLimit: 512, isPublished: true,
        createdById: admin.id,
        description: `Given a m x n grid filled with non-negative numbers, find a path from top left to bottom right, which minimizes the sum of all numbers along its path.\n\nNote: You can only move either down or right at any point in time.`,
        testCases: {
          create: [
            { input: '[[1,3,1],[1,5,1],[4,2,1]]', expectedOutput: '7', isSample: true, order: 0 },
            { input: '[[1,2,3],[4,5,6]]', expectedOutput: '12', isSample: false, order: 1 },
          ],
        },
      },
    }),
  ]);

  const contest = await prisma.contest.create({
    data: {
      title: 'Weekly Challenge #42',
      slug: 'weekly-42',
      description: 'Test your skills with this week\'s set of algorithmic challenges. Open to all skill levels!',
      rules: 'Standard competitive programming rules apply. Plagiarism will result in disqualification.',
      startTime: new Date(Date.now() + 86400000),
      endTime: new Date(Date.now() + 86400000 + 7200000),
      duration: 120,
      status: 'UPCOMING',
      isPublic: true,
      createdById: admin.id,
      challenges: {
        create: challenges.slice(0, 4).map((c, i) => ({
          challengeId: c.id,
          points: c.points,
          order: i,
        })),
      },
    },
  });

  const mcqAssessment = await prisma.mCQAssessment.create({
    data: {
      title: 'JavaScript Fundamentals',
      description: 'Test your JavaScript knowledge with this comprehensive assessment.',
      timeLimit: 30,
      passingScore: 70,
      status: 'PUBLISHED',
      createdById: admin.id,
      questions: {
        create: [
          {
            questionText: 'What is the output of typeof null in JavaScript?',
            options: ['"null"', '"object"', '"undefined"', '"boolean"'],
            correctAnswer: '"object"',
            points: 10,
            order: 0,
          },
          {
            questionText: 'Which method creates a new array with the results of calling a function for every array element?',
            options: ['forEach()', 'map()', 'filter()', 'reduce()'],
            correctAnswer: 'map()',
            points: 10,
            order: 1,
          },
          {
            questionText: 'What does the === operator do?',
            options: ['Assigns a value', 'Compares values with type coercion', 'Compares values without type coercion', 'Compares references'],
            correctAnswer: 'Compares values without type coercion',
            points: 10,
            order: 2,
          },
          {
            questionText: 'What is a closure in JavaScript?',
            options: ['A way to close a browser window', 'A function with access to its outer scope', 'A type of loop', 'A CSS property'],
            correctAnswer: 'A function with access to its outer scope',
            points: 10,
            order: 3,
          },
          {
            questionText: 'Which of the following is NOT a JavaScript data type?',
            options: ['Symbol', 'Undefined', 'Integer', 'BigInt'],
            correctAnswer: 'Integer',
            points: 10,
            order: 4,
          },
        ],
      },
    },
  });

  console.log('Seed data created successfully!');
  console.log(`  Admin: admin@codehire.com / admin123`);
  console.log(`  Recruiter: recruiter@google.com / password123`);
  console.log(`  Candidates: alice@example.com, bob@example.com, charlie@example.com / password123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

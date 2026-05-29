const { createServer } = require('http');
const { Server } = require('socket.io');
const Redis = require('ioredis');

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
const PORT = process.env.WS_PORT || 3001;

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('join:contest', (contestId) => {
    socket.join(`contest:${contestId}`);
    console.log(`Socket ${socket.id} joined contest:${contestId}`);
  });

  socket.on('leave:contest', (contestId) => {
    socket.leave(`contest:${contestId}`);
  });

  socket.on('join:challenge', (challengeId) => {
    socket.join(`challenge:${challengeId}`);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

async function broadcastLeaderboard(contestId) {
  const leaderboardKey = `leaderboard:${contestId}`;
  const cached = await redis.get(leaderboardKey);
  if (cached) {
    const data = JSON.parse(cached);
    io.to(`contest:${contestId}`).emit('leaderboard:update', {
      contestId,
      entries: data,
      timestamp: Date.now(),
    });
  }
}

async function broadcastSubmissionResult(challengeId, submission) {
  io.to(`challenge:${challengeId}`).emit('submission:result', {
    challengeId,
    submission,
    timestamp: Date.now(),
  });
}

const SUBSCRIPTION_CHANNEL = 'codehire:events';
redis.subscribe(SUBSCRIPTION_CHANNEL, (err, count) => {
  if (err) console.error('Redis subscribe error:', err);
  else console.log(`Subscribed to ${count} channel(s)`);
});

redis.on('message', async (channel, message) => {
  if (channel !== SUBSCRIPTION_CHANNEL) return;
  try {
    const event = JSON.parse(message);
    switch (event.type) {
      case 'leaderboard:update':
        await broadcastLeaderboard(event.contestId);
        break;
      case 'submission:result':
        await broadcastSubmissionResult(event.challengeId, event.submission);
        break;
      case 'contest:status':
        io.to(`contest:${event.contestId}`).emit('contest:status', event);
        break;
      default:
        break;
    }
  } catch (err) {
    console.error('Redis message error:', err);
  }
});

httpServer.listen(PORT, () => {
  console.log(`WebSocket server running on port ${PORT}`);
});

const redisPublisher = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

function publishEvent(event) {
  redisPublisher.publish(SUBSCRIPTION_CHANNEL, JSON.stringify(event));
}

module.exports = { io, publishEvent };

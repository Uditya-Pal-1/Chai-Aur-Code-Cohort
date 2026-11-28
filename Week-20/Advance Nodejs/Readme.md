# Advanced Node.js Practice

This folder contains hands-on experiments with infrastructure commonly used in production Node.js systems.

## Projects

### `learnRedis`

A TypeScript/Express/Socket.IO server that uses Redis for caching. It exposes a small static client in `public/`, fetches book data from a public API, caches the total page count in Redis, and demonstrates basic Socket.IO connection handling.

```bash
cd learnRedis
npm install
npm run dev
```

Requires Redis running on `localhost:6379`.

### `learnRedis 02`

A more complete Redis exercise. It combines:

- Express static file serving
- Socket.IO real-time events
- Redis-backed checkbox state
- Redis Pub/Sub broadcasting between server instances
- A simple Redis-based rate limiter
- Cached book API responses

```bash
cd "learnRedis 02"
npm install
npm run dev
```

The Docker Compose file in this folder can be used to start Redis locally.

### `learnQueue`

A BullMQ queueing example with separate API and worker processes. The Express API validates a `videoURL`, enqueues video-processing jobs, and workers consume them asynchronously. A second notification queue is also defined.

```bash
cd learnQueue
npm install
npm run dev
npm run worker
npm run notification-worker
```

Requires Redis because BullMQ uses it as the queue backend.

### `learnKafka-zookeeper`

A KafkaJS learning project for producing and consuming messages on the `rider-updates` topic. `admin.js` creates the topic, `producer.js` sends a rider-location update, and `consumer.js` subscribes to messages.

```bash
cd learnKafka-zookeeper
npm install
npm run dev   # creates the topic
node producer.js
node consumer.js
```

Update the broker address in `client.js` before running against your own Kafka cluster.

## Notes

- The Redis folders contain `Docker-compose.yml` files for local Redis setup.
- The Kafka folder name refers to the local broker setup used during practice; the code itself only depends on the broker address in `client.js`.
- These are learning exercises, so scripts may contain hard-coded values, sample data, or environment-specific addresses.

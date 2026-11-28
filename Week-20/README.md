<div align="center">

# Week 20 — Advanced Node.js Infrastructure

**Redis · Pub/Sub · Rate Limiting · BullMQ · Kafka · TypeScript**

This week focuses on the infrastructure layer behind production Node.js systems: caching, shared state, asynchronous job processing, and event streaming.

</div>

---

## What is inside

| Folder | Focus | Main entry points |
| --- | --- | --- |
| [`Advance Nodejs/learnRedis`](Advance%20Nodejs/learnRedis) | TypeScript + Express + Socket.IO Redis caching experiment | `src/index.ts`, `public/index.html` |
| [`Advance Nodejs/learnRedis 02`](Advance%20Nodejs/learnRedis%2002) | Redis-backed shared state, pub/sub broadcasting, rate limiting, and caching | `src/index.ts`, `public/index.html` |
| [`Advance Nodejs/learnQueue`](Advance%20Nodejs/learnQueue) | BullMQ queues and workers for asynchronous video-processing and notification jobs | `api.js`, `worker.js`, `notification-worker.js` |
| [`Advance Nodejs/learnKafka-zookeeper`](Advance%20Nodejs/learnKafka-zookeeper) | KafkaJS producer/consumer exercise for the `rider-updates` topic | `admin.js`, `producer.js`, `consumer.js` |

## Quick start

Each project is self-contained. Install dependencies inside the project folder you want to run:

```bash
cd "Week-20/Advance Nodejs/learnQueue"
npm install
npm run dev
```

For the Redis projects, start Redis first — for example with the included Docker Compose file — then run:

```bash
cd "Week-20/Advance Nodejs/learnRedis"
npm install
npm run dev
```

For Kafka, update `learnKafka-zookeeper/client.js` with your broker address, create the topic with `npm run dev` in that folder, then run `producer.js` and `consumer.js` separately.

## Concepts practiced

- Redis as a cache and shared state store
- Redis Pub/Sub for broadcasting events to Socket.IO clients
- Basic rate limiting with Redis counters
- BullMQ queues, workers, and job producers
- Kafka topics, partitions, producers, and consumer groups
- TypeScript compilation for Node.js servers

<div align="center">

For contribution guidelines, see the repository's [CONTRIBUTING.md](../CONTRIBUTING.md). For licensing details, see the [LICENSE](../LICENSE).

</div>

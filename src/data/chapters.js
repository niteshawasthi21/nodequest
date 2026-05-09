export const CHAPTERS = [
  {
    id: 'intro',
    title: 'The Awakening',
    subtitle: 'What is Node.js?',
    icon: '⚡',
    color: '#00ff88',
    xp: 80,
    badge: { id: 'awakened', icon: '⚡', name: 'Awakened', desc: 'Started the journey' },
    steps: [
      {
        type: 'story',
        title: 'Your First Mission',
        char: 'ARIA-7',
        charIcon: '🤖',
        text: "Welcome, recruit. You know JavaScript — the browser language. But there's a world beyond the browser. A world where JavaScript runs on servers, talks to databases, and powers the entire internet. That world is Node.js. Your mission: master it.",
      },
      {
        type: 'concept',
        title: 'Node.js in 60 seconds',
        points: [
          { icon: '🚀', title: 'JavaScript on the server', desc: 'Run JS outside the browser — on your machine or any server' },
          { icon: '⚙️', title: 'Powered by V8', desc: "Chrome's V8 engine executes your JS at blazing speed" },
          { icon: '🔄', title: 'Non-blocking I/O', desc: "Doesn't wait for tasks to finish — handles thousands of requests simultaneously" },
          { icon: '📦', title: '2M+ packages', desc: 'npm ecosystem gives you ready-made tools for everything' },
        ]
      },
      {
        type: 'code',
        title: 'Hello, Node.js World!',
        explanation: 'This is the most basic Node.js program. The require() function loads built-in modules. os gives you system information.',
        code: `// Browser JS — only runs in a browser
console.log("Hello from browser!");

// Node.js — runs anywhere!
const os = require('os');

console.log("Platform:", os.platform());  // 'linux', 'win32'
console.log("CPU cores:", os.cpus().length); // e.g. 8
console.log("Free RAM:", os.freemem());   // bytes of free RAM

// Node.js has superpowers the browser doesn't!`
      },
      {
        type: 'quiz',
        q: 'Who created Node.js and in what year?',
        opts: ['Brendan Eich, 1995', 'Ryan Dahl, 2009', 'Linus Torvalds, 2000', 'Douglas Crockford, 2005'],
        ans: 1,
        explain: 'Ryan Dahl created Node.js in 2009. Brendan Eich created JavaScript itself in 1995.',
        xp: 15
      },
      {
        type: 'quiz',
        q: "Node.js is single-threaded, yet handles thousands of connections. What's the secret?",
        opts: ['Magic multi-threading', 'Non-blocking event loop', 'Very fast CPU', 'Forking processes'],
        ans: 1,
        explain: "The event loop! Instead of waiting for I/O (files, network), Node registers a callback and moves on. When the I/O is ready, the callback fires. No thread is ever blocked.",
        xp: 20
      },
      {
        type: 'fill',
        title: 'Fill in the blanks',
        template: "Node.js uses Google Chrome's ___ engine and was created by ___ in ___.",
        blanks: ['V8', 'Ryan Dahl', '2009'],
        hint: 'Think: browser engine, creator name, year'
      },
      {
        type: 'order',
        title: 'What happens when Node receives a request?',
        question: 'Drag to put the Event Loop steps in order:',
        items: [
          'Request arrives at the server',
          'Event loop picks it up',
          'If I/O needed, registers callback & moves on',
          'I/O completes in background',
          'Callback fires with the result',
          'Response sent to client'
        ],
        correct: [0, 1, 2, 3, 4, 5]
      }
    ]
  },
  {
    id: 'modules',
    title: 'Module Magic',
    subtitle: 'require, exports, ES modules',
    icon: '📦',
    color: '#ff6b35',
    xp: 100,
    badge: { id: 'packager', icon: '📦', name: 'Module Master', desc: 'Mastered imports & exports' },
    steps: [
      {
        type: 'story',
        title: 'The Module System',
        char: 'ARIA-7',
        charIcon: '🤖',
        text: "Every Node.js app is built from modules — reusable pieces of code. There are 3 kinds: Built-in modules (free, comes with Node), Your own files (require('./yourfile')), and npm packages (installed from the internet). Master modules and you master code organization."
      },
      {
        type: 'code',
        title: 'CommonJS — The Classic Way',
        explanation: 'CommonJS is Node\'s original module system. module.exports = what you share. require() = what you import.',
        code: `// math.js — CREATE a module
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }
const PI = 3.14159;

module.exports = { add, multiply, PI };

// ─────────────────────────────────────
// app.js — USE the module
const math = require('./math');
console.log(math.add(5, 3));       // 8
console.log(math.multiply(4, 6));  // 24

// Destructure for cleaner imports
const { add, PI } = require('./math');
console.log(PI); // 3.14159`
      },
      {
        type: 'code',
        title: 'ES Modules — The Modern Way',
        explanation: 'ES Modules use import/export syntax (same as browser JS). Set "type": "module" in package.json to use this style.',
        code: `// math.mjs  (or math.js with "type":"module")
export function add(a, b) { return a + b; }
export const PI = 3.14159;
export default class Calculator {
  add(a, b) { return a + b; }
}

// ─────────────────────────────────────
// app.js
import { add, PI } from './math.js';
import Calculator from './math.js';  // default import

const calc = new Calculator();
console.log(calc.add(2, 3)); // 5
console.log(PI);             // 3.14159`
      },
      {
        type: 'quiz',
        q: "What does `require('./utils')` do?",
        opts: ['Installs utils from npm', 'Loads the local file ./utils.js', 'Creates a new empty module', 'Exports functions to utils'],
        ans: 1,
        explain: "require() with ./ loads a LOCAL file. Without ./ it searches node_modules and built-in modules. The .js extension is optional.",
        xp: 15
      },
      {
        type: 'quiz',
        q: 'You want ONE function from a module but not the whole object. Which syntax is best?',
        opts: [
          'const utils = require("./utils")',
          'const { myFunc } = require("./utils")',
          'import utils from "./utils"',
          'load("./utils").myFunc'
        ],
        ans: 1,
        explain: 'Destructuring const { myFunc } = require() imports only what you need — cleaner code!',
        xp: 15
      },
      {
        type: 'match',
        title: 'Match the syntax',
        question: 'Match each CommonJS term to its ES Module equivalent:',
        pairs: [
          { left: 'module.exports = fn', right: 'export default fn' },
          { left: 'module.exports = { fn }', right: 'export { fn }' },
          { left: 'const x = require("./x")', right: 'import x from "./x"' },
          { left: 'const { fn } = require("./x")', right: 'import { fn } from "./x"' },
        ]
      },
      {
        type: 'challenge',
        task: "Write the exports for a 'greet' function that returns `Hello, {name}!` using module.exports",
        starter: `// greet.js
function greet(name) {
  return \`Hello, \${name}!\`;
}

// Export the greet function:
`,
        check: (c) => c.includes('module.exports') && c.includes('greet'),
        hint: 'module.exports = { greet };  or  module.exports = greet;'
      }
    ]
  },
  {
    id: 'fs',
    title: 'File System Quest',
    subtitle: 'Read, write, watch files',
    icon: '📁',
    color: '#ffd700',
    xp: 120,
    badge: { id: 'archivist', icon: '📁', name: 'Archivist', desc: 'Conquered the file system' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'Into the File System',
        text: "The File System module is one of Node's greatest superpowers — browsers can't touch the file system! With fs you can read config files, write logs, create directories, watch for file changes, and more. The key rule: always use async versions — never block the event loop!"
      },
      {
        type: 'code',
        title: 'Reading Files',
        explanation: 'Two async styles: callback-based (older) and Promise-based with async/await (modern, preferred). Always specify utf8 encoding to get a string instead of a Buffer.',
        code: `const { readFile } = require('fs/promises');

// Modern async/await style (PREFERRED)
async function readConfig() {
  try {
    const data = await readFile('config.json', 'utf8');
    const config = JSON.parse(data);
    console.log(config);
  } catch (err) {
    console.error('File not found:', err.message);
  }
}

// Read multiple files in PARALLEL (faster!)
async function readAll() {
  const [a, b, c] = await Promise.all([
    readFile('a.txt', 'utf8'),
    readFile('b.txt', 'utf8'),
    readFile('c.txt', 'utf8'),
  ]);
  console.log(a, b, c); // All 3 at once!
}`
      },
      {
        type: 'code',
        title: 'Writing & Managing Files',
        explanation: 'writeFile() creates or overwrites. appendFile() adds to end. mkdir() with recursive:true creates nested folders safely.',
        code: `const fs = require('fs/promises');

async function manageFiles() {
  // CREATE or OVERWRITE a file
  await fs.writeFile('output.txt', 'Hello World!');

  // ADD to end of file (great for logs!)
  await fs.appendFile('app.log', \`[\${new Date()}] Server started\n\`);

  // CREATE nested directories
  await fs.mkdir('uploads/images/2024', { recursive: true });

  // RENAME a file
  await fs.rename('old.txt', 'new.txt');

  // DELETE a file
  await fs.unlink('temp.txt');

  // LIST directory contents
  const files = await fs.readdir('./src');
  console.log(files); // ['app.js', 'utils.js', ...]
}`
      },
      {
        type: 'quiz',
        q: 'Which method adds content to the END of a file without deleting existing content?',
        opts: ['writeFile', 'readFile', 'appendFile', 'createFile'],
        ans: 2,
        explain: 'appendFile() adds to the end — perfect for logs! writeFile() would overwrite everything. There is no createFile().',
        xp: 15
      },
      {
        type: 'quiz',
        q: "What does `{ recursive: true }` do in `fs.mkdir('a/b/c', { recursive: true })`?",
        opts: [
          'Only creates the last folder c',
          'Creates all nested folders a, a/b, a/b/c',
          'Deletes existing folders first',
          'Makes folders read-only'
        ],
        ans: 1,
        explain: "recursive: true creates the entire path — even if 'a' and 'b' don't exist yet. Without it, you'd get an error if parent folders are missing.",
        xp: 20
      },
      {
        type: 'challenge',
        task: "Write an async function that reads 'config.json', parses it as JSON, and catches any error",
        starter: `const { readFile } = require('fs/promises');

async function loadConfig() {
  // Read config.json with utf8 encoding
  // Parse the result as JSON
  // Catch and log any errors
  
}`,
        check: (c) => c.includes('readFile') && c.includes('config.json') && c.includes('JSON.parse') && c.includes('catch'),
        hint: "try { const data = await readFile('config.json','utf8'); return JSON.parse(data); } catch(e) { ... }"
      }
    ]
  },
  {
    id: 'http',
    title: 'HTTP Kingdom',
    subtitle: 'Build your first web server',
    icon: '🌐',
    color: '#00d4ff',
    xp: 150,
    badge: { id: 'webmaster', icon: '🌐', name: 'Web Master', desc: 'Built a web server from scratch' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'Become a Server',
        text: "Every website, every API, every app you've ever used — powered by an HTTP server. Today you become the server. With Node's built-in http module, just a few lines of code and you're serving responses to anyone on the planet. No Apache. No Nginx. Just Node."
      },
      {
        type: 'code',
        title: 'Your First HTTP Server',
        explanation: 'http.createServer() takes a callback that fires for EVERY request. req = what the client sent. res = what you send back. Always call res.end() or the connection hangs forever.',
        code: `const http = require('http');

const server = http.createServer((req, res) => {
  // req = incoming request info
  // res = your response to send back
  
  console.log(\`\${req.method} \${req.url}\`); // "GET /"

  res.writeHead(200, {
    'Content-Type': 'text/html',
    'X-Powered-By': 'Node.js'
  });
  
  res.end('<h1>Hello from Node.js!</h1>');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
// Visit localhost:3000 in your browser!`
      },
      {
        type: 'code',
        title: 'Routing — Different URLs, Different Responses',
        explanation: 'req.url gives you the path. req.method tells you GET/POST/etc. This manual routing is why Express.js was invented!',
        code: `const http = require('http');

const server = http.createServer((req, res) => {
  const { url, method } = req;
  
  if (url === '/' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Home Page</h1>');
    
  } else if (url === '/api/users' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ users: ['Alice', 'Bob'] }));
    
  } else if (url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('About page');
    
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Page Not Found');
  }
});

server.listen(3000);`
      },
      {
        type: 'quiz',
        q: 'What HTTP status code means "Resource successfully created"?',
        opts: ['200 OK', '201 Created', '204 No Content', '202 Accepted'],
        ans: 1,
        explain: '201 = Created (used after POST to create a resource). 200 = OK (general success). 204 = No Content (success but no body). Know your status codes!',
        xp: 15
      },
      {
        type: 'quiz',
        q: "What happens if you never call `res.end()` in your server handler?",
        opts: [
          'The server crashes immediately',
          'Node automatically sends a 200 response',
          'The client waits forever (connection hangs)',
          'Nothing — it resolves on its own'
        ],
        ans: 2,
        explain: "The connection hangs! The client waits for a response that never comes, eventually timing out. Always call res.end() — even for errors.",
        xp: 20
      },
      {
        type: 'match',
        title: 'Status Code Battle',
        question: 'Match each HTTP status code to its meaning:',
        pairs: [
          { left: '200', right: 'OK — request succeeded' },
          { left: '201', right: 'Created — resource made' },
          { left: '401', right: 'Unauthorized — login required' },
          { left: '404', right: 'Not Found — resource missing' },
          { left: '500', right: 'Internal Server Error' },
        ]
      },
      {
        type: 'challenge',
        task: "Add a '/health' route that responds with JSON: { status: 'ok', uptime: process.uptime() }",
        starter: `const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200);
    res.end('Home');
  }
  // Add /health route here:
  
  
});

server.listen(3000);`,
        check: (c) => c.includes('/health') && c.includes('uptime') && (c.includes('JSON.stringify') || c.includes("'application/json'")),
        hint: "else if (req.url === '/health') { res.writeHead(200, {'Content-Type':'application/json'}); res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() })); }"
      }
    ]
  },
  {
    id: 'events',
    title: 'Events & Emitters',
    subtitle: 'The backbone of Node.js',
    icon: '⚡',
    color: '#bf5fff',
    xp: 120,
    badge: { id: 'sparky', icon: '⚡', name: 'Event Wizard', desc: 'Mastered the event system' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'Everything is an Event',
        text: "Node.js is built on events. A file finished reading? Event. HTTP request arrived? Event. Data coming in from a stream? Event. The EventEmitter class is the heart of Node.js — almost everything extends it: servers, streams, even the process itself. Master events, master Node."
      },
      {
        type: 'code',
        title: 'EventEmitter — Create Your Own Events',
        explanation: 'on() registers a listener. emit() fires it. once() fires only the first time then auto-removes. removeListener() unsubscribes.',
        code: `const EventEmitter = require('events');

// Create your own event system
const emitter = new EventEmitter();

// Register listeners
emitter.on('login', (user) => {
  console.log(\`\${user} logged in\`);
});

emitter.on('login', (user) => {
  console.log(\`Sending welcome email to \${user}\`);
});

// ONE-TIME listener (removes itself after first fire)
emitter.once('first-visit', (page) => {
  console.log('First visit to:', page);
});

// Fire the events
emitter.emit('login', 'Alice');    // fires BOTH listeners
emitter.emit('first-visit', '/'); // fires once
emitter.emit('first-visit', '/'); // does nothing

// Count listeners
console.log(emitter.listenerCount('login')); // 2`
      },
      {
        type: 'code',
        title: 'Extend EventEmitter — Build Your Own Class',
        explanation: 'Real Node.js modules extend EventEmitter. This is how streams, servers, and sockets work under the hood.',
        code: `const EventEmitter = require('events');

class Database extends EventEmitter {
  constructor() {
    super();
    this.connected = false;
  }
  
  connect(url) {
    // Simulate async connection
    setTimeout(() => {
      this.connected = true;
      this.emit('connected', { url, time: Date.now() });
    }, 1000);
  }
  
  query(sql) {
    if (!this.connected) {
      this.emit('error', new Error('Not connected!'));
      return;
    }
    this.emit('query', { sql, timestamp: Date.now() });
  }
}

const db = new Database();
db.on('connected', (info) => console.log('DB connected:', info.url));
db.on('error', (err) => console.error('DB Error:', err.message));
db.connect('mongodb://localhost:27017');`
      },
      {
        type: 'quiz',
        q: 'What is the difference between .on() and .once()?',
        opts: [
          'on() is faster than once()',
          'once() fires only on the first emit, then auto-removes itself',
          'on() only works for built-in events',
          'They are identical'
        ],
        ans: 1,
        explain: 'once() is perfect for setup events (first connection, first login) where you only want to react once. on() keeps firing every time emit() is called.',
        xp: 15
      },
      {
        type: 'challenge',
        task: "Create a 'TaskQueue' EventEmitter class. When addTask(name) is called, emit a 'task:added' event with the task name",
        starter: `const EventEmitter = require('events');

class TaskQueue extends EventEmitter {
  addTask(name) {
    // emit 'task:added' event with the task name
    
  }
}

const queue = new TaskQueue();
queue.on('task:added', (name) => console.log('Added:', name));
queue.addTask('Build API'); // Should log: Added: Build API`,
        check: (c) => c.includes("emit('task:added'") || c.includes('emit("task:added"'),
        hint: "this.emit('task:added', name);"
      }
    ]
  },
  {
    id: 'express',
    title: 'Express Fortress',
    subtitle: 'Routes, middleware, REST APIs',
    icon: '🏰',
    color: '#ff3366',
    xp: 180,
    badge: { id: 'knight', icon: '🏰', name: 'API Knight', desc: 'Built a full REST API' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'Enter Express.js',
        text: "Raw http module is powerful but painful. Express.js is the most popular Node.js framework — used by Netflix, IBM, Uber. It wraps the http module with elegant routing, powerful middleware, and a clean API. Every Node.js developer needs to know Express."
      },
      {
        type: 'code',
        title: 'Express Basics',
        explanation: 'app.get/post/put/delete() define routes. req.params gets URL params. req.body gets POST data (needs express.json() middleware). res.json() sends JSON automatically.',
        code: `const express = require('express');
const app = express();

// Built-in middleware — parse JSON request bodies
app.use(express.json());

// GET route
app.get('/', (req, res) => {
  res.send('<h1>Hello Express!</h1>');
});

// URL parameters with :paramName
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  res.json({ userId: id, name: 'Alice' });
});

// Query strings: /search?term=node&limit=10
app.get('/search', (req, res) => {
  const { term, limit = 10 } = req.query;
  res.json({ results: [], term, limit });
});

// POST — receive JSON data
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({ id: Date.now(), name, email });
});

app.listen(3000, () => console.log('Running on :3000'));`
      },
      {
        type: 'code',
        title: 'Middleware — The Magic of Express',
        explanation: 'Middleware are functions that run between request and response. They can log, authenticate, validate, transform. MUST call next() to continue the chain.',
        code: `const express = require('express');
const app = express();

// Global middleware — runs for EVERY request
app.use((req, res, next) => {
  console.log(\`[\${new Date().toISOString()}] \${req.method} \${req.url}\`);
  next(); // ALWAYS call next() or requests hang!
});

// Auth middleware — reusable function
const requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  // In real code: verify JWT here
  req.userId = 'user_123';
  next();
};

// Apply middleware only to specific routes
app.get('/profile', requireAuth, (req, res) => {
  res.json({ userId: req.userId, data: 'your profile' });
});

// Error handling middleware (4 parameters!)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something broke!' });
});`
      },
      {
        type: 'quiz',
        q: "In Express middleware, what happens if you forget to call `next()`?",
        opts: [
          'Express automatically calls it',
          'The request hangs forever — the client never gets a response',
          'An error is thrown immediately',
          'The route handler runs anyway'
        ],
        ans: 1,
        explain: "Forgetting next() is a classic Express bug. The request just hangs — the client waits and eventually times out. Always call next() unless you're sending a response!",
        xp: 20
      },
      {
        type: 'quiz',
        q: 'What HTTP method + status code should a successful resource deletion return?',
        opts: ['GET 200', 'POST 201', 'DELETE 204', 'PUT 200'],
        ans: 2,
        explain: 'DELETE with 204 No Content is the standard — "it worked, nothing to send back." You could also return 200 with a confirmation message.',
        xp: 15
      },
      {
        type: 'order',
        title: 'Middleware Chain Order',
        question: 'Arrange this Express request lifecycle in the correct order:',
        items: [
          'Client sends HTTP request',
          'Express receives the request',
          'Logger middleware runs',
          'Auth middleware validates token',
          'Route handler executes',
          'Response sent to client'
        ],
        correct: [0, 1, 2, 3, 4, 5]
      },
      {
        type: 'challenge',
        task: "Add a PUT route at '/users/:id' that updates a user. Return JSON: { updated: true, id, data: req.body }",
        starter: `const express = require('express');
const app = express();
app.use(express.json());

app.get('/users/:id', (req, res) => {
  res.json({ id: req.params.id });
});

// Add PUT /users/:id route here:


app.listen(3000);`,
        check: (c) => c.includes('put') && c.includes('/users/:id') && c.includes('updated'),
        hint: "app.put('/users/:id', (req, res) => { res.json({ updated: true, id: req.params.id, data: req.body }); });"
      }
    ]
  },
  {
    id: 'async',
    title: 'Async Dungeon',
    subtitle: 'Callbacks, Promises, async/await',
    icon: '⏳',
    color: '#00ff88',
    xp: 160,
    badge: { id: 'timekeeper', icon: '⏳', name: 'Async Hero', desc: 'Tamed asynchronous code' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'The Async Evolution',
        text: "Async code is Node's superpower but also its biggest learning curve. You'll master 3 patterns that evolved over time: Callbacks (2009), Promises (2015), and async/await (2017). Each solves the same problem more elegantly. In 2024, use async/await — but understand all three to read existing code."
      },
      {
        type: 'code',
        title: 'Three Ways to Handle Async',
        explanation: 'Callbacks nest infinitely (callback hell). Promises chain cleanly. async/await reads like synchronous code. All do the same thing!',
        code: `// ❌ CALLBACKS — leads to "callback hell"
readFile('a.txt', (errA, a) => {
  readFile('b.txt', (errB, b) => {
    readFile('c.txt', (errC, c) => {
      console.log(a, b, c); // 3 levels deep...
    });
  });
});

// ✅ PROMISES — chained, flat
readFile('a.txt')
  .then(a => readFile('b.txt').then(b => [a, b]))
  .then(([a, b]) => console.log(a, b))
  .catch(err => console.error(err));

// ✅✅ ASYNC/AWAIT — cleanest, use this!
async function readAll() {
  try {
    const a = await readFile('a.txt', 'utf8');
    const b = await readFile('b.txt', 'utf8');
    console.log(a, b);
  } catch (err) {
    console.error('Failed:', err.message);
  }
}`
      },
      {
        type: 'code',
        title: 'Promise.all — Parallel Execution',
        explanation: 'Awaiting sequentially wastes time. Promise.all() starts all tasks simultaneously and waits for ALL to finish. Much faster!',
        code: `const { readFile } = require('fs/promises');

// ❌ SEQUENTIAL — each waits for previous
async function slow() {
  const a = await readFile('a.txt', 'utf8'); // waits 100ms
  const b = await readFile('b.txt', 'utf8'); // waits 100ms  
  const c = await readFile('c.txt', 'utf8'); // waits 100ms
  // Total: 300ms
}

// ✅ PARALLEL — all start at the same time!
async function fast() {
  const [a, b, c] = await Promise.all([
    readFile('a.txt', 'utf8'),  // all 3 start
    readFile('b.txt', 'utf8'),  // simultaneously
    readFile('c.txt', 'utf8'),
  ]);
  // Total: ~100ms (as fast as the slowest one)
  console.log(a, b, c);
}

// Promise.allSettled — even if one fails
const results = await Promise.allSettled([p1, p2, p3]);
// [{status:'fulfilled',value:...}, {status:'rejected',reason:...}]`
      },
      {
        type: 'quiz',
        q: 'You need to fetch user data AND their orders at the same time. Which is the BEST approach?',
        opts: [
          'await fetchUser(); await fetchOrders();',
          'await Promise.all([fetchUser(), fetchOrders()])',
          'fetchUser().then(() => fetchOrders())',
          'Use setTimeout for both'
        ],
        ans: 1,
        explain: 'Promise.all() starts BOTH requests simultaneously. Sequential awaits are slow — fetchOrders() would wait for fetchUser() to finish first unnecessarily.',
        xp: 20
      },
      {
        type: 'fill',
        title: 'Complete the async function',
        template: 'async function getData() { ___ { const data = ___ fetch(url); return data.json(); } ___ (err) { console.error(err); } }',
        blanks: ['try', 'await', 'catch'],
        hint: 'try → await → catch'
      },
      {
        type: 'challenge',
        task: "Write fetchMultiple() that uses Promise.all to fetch from 3 URLs simultaneously and returns all results",
        starter: `async function fetchMultiple(url1, url2, url3) {
  // Use Promise.all to fetch all 3 URLs at once
  // Return the array of results
  
}`,
        check: (c) => c.includes('Promise.all') && c.includes('await') && c.includes('fetch'),
        hint: "const results = await Promise.all([fetch(url1), fetch(url2), fetch(url3)]); return results;"
      }
    ]
  },
  {
    id: 'streams',
    title: 'Stream Surfers',
    subtitle: 'Readable, Writable, Transform',
    icon: '🌊',
    color: '#00d4ff',
    xp: 140,
    badge: { id: 'surfer', icon: '🌊', name: 'Stream Surfer', desc: 'Mastered data streams' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'Go With the Flow',
        text: "Imagine downloading a 4GB video file. Do you wait for the entire file to download before watching? No — it streams! Node.js streams work the same way. Process data in chunks, not all at once. This is how Node handles massive files without crashing, and how HTTP responses stream to browsers."
      },
      {
        type: 'concept',
        title: 'The 4 Stream Types',
        points: [
          { icon: '📖', title: 'Readable', desc: 'Read data in chunks — fs.createReadStream, HTTP requests, process.stdin' },
          { icon: '✍️', title: 'Writable', desc: 'Write data in chunks — fs.createWriteStream, HTTP responses, process.stdout' },
          { icon: '🔄', title: 'Transform', desc: 'Read AND write — modify data in-flight (compress, encrypt, uppercase)' },
          { icon: '🔀', title: 'Duplex', desc: 'Read AND write independently — TCP sockets, WebSockets' },
        ]
      },
      {
        type: 'code',
        title: 'Streams in Action — pipe()',
        explanation: 'pipe() is the magic method. It connects a Readable to a Writable, handling backpressure (flow control) automatically.',
        code: `const fs = require('fs');
const zlib = require('zlib');

// Read a huge file — memory efficient!
const readable = fs.createReadStream('huge-video.mp4');
readable.on('data', (chunk) => {
  console.log(\`Received \${chunk.length} bytes\`);
});
readable.on('end', () => console.log('Done reading!'));

// ─── PIPE: The Power Move ───────────────────────
// Instead of loading 4GB into memory:
const readStream = fs.createReadStream('huge-file.mp4');
const writeStream = fs.createWriteStream('copy.mp4');
readStream.pipe(writeStream);
// Reads chunk → immediately writes chunk → repeat
// Memory stays low no matter the file size!

// CHAIN TRANSFORMS: read → compress → write
fs.createReadStream('data.txt')
  .pipe(zlib.createGzip())        // compress on the fly
  .pipe(fs.createWriteStream('data.txt.gz'));
// The original file is never fully loaded into memory`
      },
      {
        type: 'quiz',
        q: 'A server needs to send a 10GB file to a client. What is the CORRECT approach?',
        opts: [
          'fs.readFileSync() then res.send()',
          'Stream the file: fs.createReadStream().pipe(res)',
          'Split into 1MB chunks manually',
          'Compress first, then readFileSync'
        ],
        ans: 1,
        explain: 'Streaming pipes directly to the response — minimal memory usage. readFileSync would load 10GB into RAM and crash the server (or take forever).',
        xp: 20
      },
      {
        type: 'quiz',
        q: 'What does "backpressure" mean in the context of Node.js streams?',
        opts: [
          'The server pushing data back to the client',
          'When a writable stream is slower than readable — pipe() handles this automatically',
          'Network congestion from too many requests',
          'CPU pressure from processing streams'
        ],
        ans: 1,
        explain: 'Backpressure happens when the Readable produces data faster than the Writable can consume it. pipe() handles this automatically — it pauses/resumes the readable as needed.',
        xp: 25
      }
    ]
  },
  {
    id: 'npm',
    title: 'npm Marketplace',
    subtitle: 'Packages, scripts, versioning',
    icon: '🛒',
    color: '#ffd700',
    xp: 100,
    badge: { id: 'merchant', icon: '🛒', name: 'npm Merchant', desc: 'Navigated the npm ecosystem' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'The World\'s Largest Marketplace',
        text: "npm is the world's largest software registry — over 2 million packages! Need to validate email? npm package. Generate PDFs? npm package. Process payments? npm package. Your job isn't to reinvent wheels — it's to compose the right packages into great apps."
      },
      {
        type: 'code',
        title: 'npm Commands You Need Daily',
        explanation: 'Learn these commands — you\'ll type them hundreds of times. The difference between dependencies and devDependencies matters in production.',
        code: `# Initialize a new project (creates package.json)
npm init -y

# Install and SAVE to dependencies (ships to prod)
npm install express
npm i express          # shorthand

# Install to devDependencies (local dev only)
npm install --save-dev nodemon jest
npm i -D nodemon       # shorthand

# Install globally (CLI tools)
npm install -g typescript ts-node

# Install all dependencies from package.json
npm install            # (after cloning a repo)

# Update packages
npm update
npm outdated           # see what's out of date

# Remove a package
npm uninstall express

# Run custom scripts
npm run dev
npm test               # shorthand for npm run test
npm start              # shorthand for npm run start`
      },
      {
        type: 'code',
        title: 'package.json — Your Project\'s Blueprint',
        explanation: 'package.json defines your project. scripts let you create shortcuts for common commands. ^ vs ~ controls which versions npm installs.',
        code: `{
  "name": "my-awesome-api",
  "version": "1.0.0",
  "description": "A REST API built with Node.js",
  "main": "src/index.js",
  
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "test": "jest --coverage",
    "lint": "eslint src/",
    "build": "tsc"
  },
  
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.6.0",
    "jsonwebtoken": "^9.0.0"
  },
  
  "devDependencies": {
    "nodemon": "^3.0.1",
    "jest": "^29.7.0",
    "eslint": "^8.54.0"
  },
  
  "engines": { "node": ">=18.0.0" }
}`
      },
      {
        type: 'quiz',
        q: 'What does `^` mean in `"express": "^4.18.2"`?',
        opts: [
          'Exact version 4.18.2 only',
          'Any version ≥4.18.2 but <5.0.0 (minor & patch updates)',
          'Any version above 4.18.2 including v5',
          'Always install the absolute latest'
        ],
        ans: 1,
        explain: "^ (caret) = compatible updates. ^4.18.2 accepts 4.19.0 or 4.18.5 but NOT 5.0.0. ~ (tilde) = patch only. ~4.18.2 accepts 4.18.5 but NOT 4.19.0.",
        xp: 20
      },
      {
        type: 'quiz',
        q: "Why should testing tools like Jest be in `devDependencies`, not `dependencies`?",
        opts: [
          'Jest doesn\'t work as a dependency',
          'devDependencies are skipped in production (npm install --production), reducing server size',
          'They run faster as devDependencies',
          'No real difference'
        ],
        ans: 1,
        explain: "Production servers run 'npm install --production' which skips devDependencies. This makes deployments smaller and faster. Never bloat production with dev tools!",
        xp: 20
      },
      {
        type: 'match',
        title: 'npm command matcher',
        question: 'Match each npm command to what it does:',
        pairs: [
          { left: 'npm init -y', right: 'Create package.json with defaults' },
          { left: 'npm i -D jest', right: 'Install jest as devDependency' },
          { left: 'npm outdated', right: 'Show packages that need updates' },
          { left: 'npm run build', right: 'Execute the build script' },
        ]
      }
    ]
  },
  {
    id: 'db',
    title: 'Database Dragons',
    subtitle: 'MongoDB, Mongoose, queries',
    icon: '🐉',
    color: '#ff6b35',
    xp: 200,
    badge: { id: 'dragonslayer', icon: '🐉', name: 'DB Dragon Slayer', desc: 'Conquered databases' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'Slay the Data Dragon',
        text: "Data needs a home. Node.js works with ALL databases — MongoDB, PostgreSQL, MySQL, Redis. We'll conquer MongoDB with Mongoose: the most popular combo in Node. Mongoose adds schemas (data structure enforcement) on top of MongoDB's flexible document storage."
      },
      {
        type: 'code',
        title: 'Mongoose CRUD Operations',
        explanation: 'Mongoose wraps MongoDB. Create a Schema → create a Model → use Model for CRUD. All operations return Promises — use async/await.',
        code: `const mongoose = require('mongoose');
await mongoose.connect('mongodb://localhost/myapp');

// 1. SCHEMA — define data shape
const userSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, unique: true, lowercase: true },
  age:       { type: Number, min: 0, max: 150 },
  role:      { type: String, enum: ['user','admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

// 2. MODEL — the database interface
const User = mongoose.model('User', userSchema);

// 3. CRUD ──────────────────────────────────────
// CREATE
const user = await User.create({ name: 'Alice', email: 'alice@test.com', age: 25 });

// READ — find all adults
const adults = await User.find({ age: { $gte: 18 } }).sort({ name: 1 });

// READ — find one
const alice = await User.findOne({ email: 'alice@test.com' });

// UPDATE
await User.findByIdAndUpdate(user._id, { age: 26 }, { new: true });

// DELETE
await User.findByIdAndDelete(user._id);`
      },
      {
        type: 'quiz',
        q: 'In MongoDB, what does `{ age: { $gte: 18, $lt: 65 } }` match?',
        opts: [
          'Age exactly between 18 and 65',
          'Age ≥18 AND age <65',
          'Age >18 OR age <65',
          'Age not equal to 18 or 65'
        ],
        ans: 1,
        explain: '$gte = greater than or equal. $lt = less than. Combined: 18 ≤ age < 65. MongoDB operators: $gt, $gte, $lt, $lte, $eq, $ne, $in, $nin.',
        xp: 20
      },
      {
        type: 'challenge',
        task: "Write a Mongoose query: find all users where role is 'admin', sorted by name ascending, limited to 10",
        starter: `// Write the query:
const admins = await User
  // .find where role === 'admin'
  // .sort by name ascending (1)
  // .limit to 10 results
  ;

console.log(admins);`,
        check: (c) => c.includes('find') && c.includes('admin') && c.includes('sort') && c.includes('limit'),
        hint: "User.find({ role: 'admin' }).sort({ name: 1 }).limit(10)"
      }
    ]
  },
  {
    id: 'auth',
    title: 'Auth Citadel',
    subtitle: 'JWT, bcrypt, security',
    icon: '🔐',
    color: '#bf5fff',
    xp: 200,
    badge: { id: 'guardian', icon: '🔐', name: 'Auth Guardian', desc: 'Secured the application' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'The Security Imperative',
        text: "Authentication (who are you?) and authorization (what can you do?) are the most critical parts of any app. Get them wrong and you expose user data. We'll implement the industry standard: bcrypt for passwords, JWT tokens for sessions. These skills protect real users."
      },
      {
        type: 'code',
        title: 'bcrypt — Password Hashing',
        explanation: 'NEVER store plain text passwords. bcrypt hashes them with a salt — even if your DB leaks, passwords are safe. saltRounds=10 is the sweet spot: secure but not too slow.',
        code: `const bcrypt = require('bcryptjs');

// REGISTRATION: Hash before saving
async function registerUser(password) {
  const saltRounds = 10; // higher = slower = more secure
  const hash = await bcrypt.hash(password, saltRounds);
  
  // Store 'hash' in database, NEVER 'password'
  await User.create({ password: hash });
  // "$2a$10$N9qo8uLOickgx2ZMRZ..." — unrecognizable!
}

// LOGIN: Verify password
async function loginUser(inputPassword, storedHash) {
  const isMatch = await bcrypt.compare(inputPassword, storedHash);
  
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }
  return true; // password matches!
}

// WHY BCRYPT?
// • Adds random "salt" — same password → different hash each time
// • Intentionally slow — brute force attacks take years
// • Industry standard for 25+ years`
      },
      {
        type: 'code',
        title: 'JWT — Stateless Authentication',
        explanation: 'JWT = JSON Web Token. Sign a token at login, verify it on every protected request. No session storage needed — the token IS the session.',
        code: `const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET; // keep this safe!

// After successful login: SIGN a token
function createToken(user) {
  return jwt.sign(
    { userId: user._id, role: user.role }, // payload
    SECRET,
    { expiresIn: '7d' }  // token expires in 7 days
  );
}

// On every protected request: VERIFY the token
function verifyToken(token) {
  return jwt.verify(token, SECRET);
  // Returns payload or throws JsonWebTokenError
}

// Middleware to protect Express routes
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  // "Authorization: Bearer eyJhbGc..."
  
  if (!token) return res.status(401).json({ error: 'Login required' });
  
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};

app.get('/dashboard', authenticate, (req, res) => {
  res.json({ welcome: req.user.userId });
});`
      },
      {
        type: 'quiz',
        q: 'A database with hashed passwords leaks publicly. What can attackers do?',
        opts: [
          'Nothing — hashes are completely unbreakable',
          'Reverse the hash to get passwords instantly',
          'Try common passwords (brute force) — but it\'s very slow with bcrypt',
          'Use the hashes directly to log in'
        ],
        ans: 2,
        explain: "Bcrypt makes brute force extremely slow (10s+ per attempt). Common passwords ('password123') might be cracked eventually — this is why you need strong passwords AND bcrypt!",
        xp: 25
      },
      {
        type: 'quiz',
        q: 'A JWT is encoded but NOT encrypted. What does this mean?',
        opts: [
          'The token content is completely hidden',
          'Anyone can READ the payload — never put sensitive data in JWT',
          'The token cannot be verified',
          'It means the token has expired'
        ],
        ans: 1,
        explain: "JWT payloads are just base64-encoded — anyone can decode and read them! Never put passwords, credit cards, or secrets in JWT. The SIGNATURE proves it hasn't been tampered with, but the content is readable.",
        xp: 25
      }
    ]
  },
  {
    id: 'advanced',
    title: 'The Final Boss',
    subtitle: 'Clusters, Workers, Production',
    icon: '👑',
    color: '#ffd700',
    xp: 300,
    badge: { id: 'master', icon: '👑', name: 'Node.js Master', desc: 'Completed the entire journey' },
    steps: [
      {
        type: 'story',
        char: 'ARIA-7',
        charIcon: '🤖',
        title: 'The Final Challenge',
        text: "You've come so far. Now the final boss: production-grade Node.js. Node runs on a single CPU core by default — wasteful on modern servers! Cluster mode uses ALL cores. Worker Threads offload CPU-heavy tasks. Together, they unlock Node.js's true power."
      },
      {
        type: 'code',
        title: 'Cluster Module — Use ALL CPU Cores',
        explanation: 'Node is single-threaded. An 8-core server runs 1 core — 87.5% wasted! Cluster spawns one process per core. The OS load-balances incoming connections automatically.',
        code: `const cluster = require('cluster');
const http = require('http');
const os = require('os');
const numCPUs = os.cpus().length; // e.g. 8

if (cluster.isPrimary) {
  console.log(\`Primary \${process.pid} running\`);
  
  // Spawn one worker per CPU core
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  
  // Auto-restart crashed workers
  cluster.on('exit', (worker, code) => {
    console.log(\`Worker \${worker.process.pid} died (code: \${code})\`);
    console.log('Restarting...');
    cluster.fork();
  });
  
} else {
  // Each worker is an independent Node process
  http.createServer((req, res) => {
    res.end(\`Handled by worker \${process.pid}\`);
  }).listen(3000);
  
  console.log(\`Worker \${process.pid} started\`);
}
// Result: 8 cores → 8x the request throughput!`
      },
      {
        type: 'code',
        title: 'Worker Threads — Parallel CPU Work',
        explanation: 'For CPU-intensive tasks (image resize, encryption, ML), Worker Threads run true parallel computation without blocking the event loop.',
        code: `const { Worker, isMainThread, parentPort, workerData } 
  = require('worker_threads');

if (isMainThread) {
  // Main thread: spin up a worker for heavy computation
  console.log('Main thread:', process.pid);
  
  const worker = new Worker(__filename, {
    workerData: { items: [1, 2, 3, 4, 5, 6, 7, 8] }
  });
  
  worker.on('message', (result) => {
    console.log('Result from worker:', result); // 36
  });
  
  worker.on('error', (err) => console.error(err));
  
  // Main thread is NOT blocked — can handle HTTP requests!
  console.log('Main thread free to handle other requests');
  
} else {
  // Worker thread: do the heavy CPU work
  const { items } = workerData;
  
  // Simulate CPU-intensive work
  const result = items.reduce((sum, n) => sum + n * n, 0);
  
  parentPort.postMessage(result); // send result back
}`
      },
      {
        type: 'quiz',
        q: 'Your Node.js app processes video uploads (CPU-intensive). The event loop blocks for 5 seconds per video. What is the fix?',
        opts: [
          'Use async/await with setTimeout',
          'Use Worker Threads to offload CPU work off the main thread',
          'Add more RAM to the server',
          'Use Promise.all()'
        ],
        ans: 1,
        explain: "async/await doesn't help with CPU work — it only helps with I/O. Worker Threads run TRUE parallel code on separate threads, keeping the main event loop free to handle other requests.",
        xp: 30
      },
      {
        type: 'quiz',
        q: 'Cluster vs Worker Threads — when should you use Cluster?',
        opts: [
          'For CPU-intensive single tasks',
          'To scale an HTTP server across all CPU cores',
          'To share memory between Node processes',
          'For background job queues only'
        ],
        ans: 1,
        explain: "Cluster = multiple Node PROCESSES for HTTP scalability. Worker Threads = multiple THREADS within one process for CPU tasks. Use Cluster for web servers, Workers for computation.",
        xp: 30
      },
      {
        type: 'order',
        title: 'Production Deployment Checklist',
        question: 'Order these production steps correctly:',
        items: [
          'Set NODE_ENV=production',
          'Run npm install --production',
          'Set all environment variables',
          'Start with cluster mode or PM2',
          'Configure reverse proxy (Nginx)',
          'Set up monitoring and logging'
        ],
        correct: [0, 1, 2, 3, 4, 5]
      }
    ]
  }
];

export const TOTAL_XP = CHAPTERS.reduce((sum, ch) => sum + ch.xp, 0);

//!! William M- CIS 3rdQtr recipe backend

import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import recipeRouter from './src/routes/routes.js';
import bodyParser from 'body-parser';
const err404 = [
  "I can't find it.  Maybe it fell into the couch cushions?",
  'Did you check your other pants?',
  "Where's the kaboom?  There's supposed to be an earth shattering kaboom!",
  'I <em>smurf</em> it when that happens!',
  "What's that, Lassie?  The file fell down the well?  AGAIN?!?",
  'HONEY!!  Have you seen my file anywhere?',
  'I -KNOW- I left that file around here somewhere...',
  "I'm certain we parked on level 5",
  "I'm sorry, Dave, I can't do that.",
];
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(cors());
app.use(cookieParser());

// allow 'blob:' image-src to allow previewing image before uploading.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: { directives: { 'img-src': ["'self'", 'blob:'] } } }));

// app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' }, contentSecurityPolicy: { directives: { 'img-src': ["'self'", 'blob:'] } } }));
// app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' } }));
app.use(cors({ origin: '*', credentials: true }));
app.use(bodyParser.raw({ type: 'image/*' }));

app.use(express.static('public'));

// API endpoints
app.use('/', recipeRouter);

app.get('/', (req, res) => {
  res.send(html);
});

app.use('/', (req, res) => res.status(400).json({ error: Math.floor(Math.random * err404.length) }));

let port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`${new Date().toLocaleTimeString()}: server started at: http://localhost:${port}`);
});

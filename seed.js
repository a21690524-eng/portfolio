// Run once: npm run seed   (replaces the projects collection with the samples below)
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = [
  {
    title: 'Weather Now',
    description: 'A city search app that shows current conditions and a five-day forecast from a public weather API.',
    tech: ['JavaScript', 'REST API', 'CSS Grid'],
    liveUrl: '', repoUrl: '', order: 1
  },
  {
    title: 'Task Board',
    description: 'A drag-and-drop kanban board with user accounts, saved to a database.',
    tech: ['React', 'Express', 'MongoDB'],
    liveUrl: '', repoUrl: '', order: 2
  },
  {
    title: 'Recipe Finder',
    description: 'Search recipes by ingredient and save favourites to a personal list.',
    tech: ['Node.js', 'MongoDB', 'HTML/CSS'],
    liveUrl: '', repoUrl: '', order: 3
  }
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log(`Seeded ${projects.length} projects`);
  await mongoose.disconnect();
})().catch((err) => { console.error(err); process.exit(1); });

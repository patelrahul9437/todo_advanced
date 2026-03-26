import React from 'react';
import { Link } from 'react-router-dom';
import Button from './components/ui/Button';
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from './components/ui/Card';

function App() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10 dark:bg-indigo-900/20 dark:text-indigo-400 dark:ring-indigo-400/20 mb-6">
          Version 2.0 is now live
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl mb-6">
          Master your workflow with <span className="text-indigo-600">NoteFlow</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
          The all-in-one task management platform designed for high-performance teams and creative individuals. Drag, drop, and conquer your day.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/todo">
            <Button size="lg" className="h-12 px-8">Go to Tasks</Button>
          </Link>
          <Button variant="secondary" size="lg" className="h-12 px-8">View Docs</Button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            title="Smart Reordering" 
            description="Drag and drop tasks with fluid animations and zero layout shift."
            icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>}
          />
          <FeatureCard 
            title="Dark Mode" 
            description="Easy on the eyes, day or night. Switch themes with a single click."
            icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>}
          />
          <FeatureCard 
            title="Collaborative" 
            description="Built for modern teams with real-time updates and cloud sync."
            icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
          />
        </div>
      </motion.div>
    </div>
  );
}

const FeatureCard = ({ title, description, icon }) => (
  <Card className="text-left p-6">
    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
      {icon}
    </div>
    <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{title}</h3>
    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{description}</p>
  </Card>
);

import { motion } from 'framer-motion';
export default App;

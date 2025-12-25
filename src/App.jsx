import React, { useState } from 'react';
import { Video, LogOut, User, Lock, BookOpen } from 'lucide-react';

export default function EnglishClassPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [currentUser, setCurrentUser] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('Grade 1');
  const [error, setError] = useState('');

  // Student credentials with their grades
  const students = {
    'student1': { password: 'pass123', grade: 'Grade 1' },
    'student2': { password: 'pass123', grade: 'Grade 2' },
    'student3': { password: 'pass123', grade: 'Grade 5' },
  };

  // Videos organized by grade
  const videosByGrade = {
    'Grade 1': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 1 - Lesson 1: ABC Song', description: 'Learning the alphabet' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 1 - Lesson 2: Simple Words', description: 'Basic vocabulary' },
    ],
    'Grade 2': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 2 - Lesson 1: Reading Practice', description: 'Simple sentences' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 2 - Lesson 2: Phonics', description: 'Letter sounds' },
    ],
    'Grade 3': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 3 - Lesson 1: Grammar Basics', description: 'Nouns and verbs' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 3 - Lesson 2: Story Time', description: 'Reading comprehension' },
    ],
    'Grade 4': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 4 - Lesson 1: Tenses', description: 'Present and past tense' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 4 - Lesson 2: Creative Writing', description: 'Writing stories' },
    ],
    'Grade 5': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 5 - Lesson 1: Advanced Grammar', description: 'Complex sentences' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 5 - Lesson 2: Essay Writing', description: 'Structured writing' },
    ],
    'Grade 6': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 6 - Lesson 1: Literature', description: 'Reading novels' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 6 - Lesson 2: Debate Skills', description: 'Speaking practice' },
    ],
    'Grade 7': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 7 - Lesson 1: Poetry', description: 'Understanding poems' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 7 - Lesson 2: Research Skills', description: 'How to research' },
    ],
    'Grade 8': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 8 - Lesson 1: Shakespeare', description: 'Classic literature' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 8 - Lesson 2: Persuasive Writing', description: 'Arguments and opinions' },
    ],
    'Grade 9': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 9 - Lesson 1: Advanced Literature', description: 'Literary analysis' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 9 - Lesson 2: Public Speaking', description: 'Presentations' },
    ],
    'Grade 10': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 10 - Lesson 1: Exam Preparation', description: 'O/L English prep' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 10 - Lesson 2: Writing Skills', description: 'Advanced essays' },
    ],
    'Grade 11': [
      { id: 'dQw4w9WgXcQ', title: 'Grade 11 - Lesson 1: A/L English', description: 'Advanced level prep' },
      { id: 'dQw4w9WgXcQ', title: 'Grade 11 - Lesson 2: Critical Thinking', description: 'Analysis skills' },
    ],
  };

  const grades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11'];

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    if (students[username] && students[username].password === password) {
      setIsLoggedIn(true);
      setCurrentUser(username);
      setSelectedGrade(students[username].grade);
    } else {
      setError('වැරදි username හෝ password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setCurrentUser('');
    setError('');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
              <Video className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">English Class</h1>
            <p className="text-gray-600 mt-2">Video Portal - Grade 1 to 11</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="inline w-4 h-4 mr-1" />
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="ඔබේ username ඇතුළත් කරන්න"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Lock className="inline w-4 h-4 mr-1" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="ඔබේ password ඇතුළත් කරන්න"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
            >
              Log In
            </button>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
            <p className="font-semibold mb-2">Demo Credentials:</p>
            <p>Username: student1 (Grade 1)</p>
            <p>Username: student2 (Grade 2)</p>
            <p>Username: student3 (Grade 5)</p>
            <p>Password: pass123</p>
          </div>
        </div>
      </div>
    );
  }

  const currentVideos = videosByGrade[selectedGrade] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-indigo-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Video className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">English Class Videos</h1>
              <p className="text-sm text-indigo-200">Grade 1 - 11</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">Welcome, {currentUser}!</span>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-indigo-700 hover:bg-indigo-800 px-4 py-2 rounded-lg transition duration-200"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center mb-4">
            <BookOpen className="w-5 h-5 text-indigo-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-800">Select Grade / ශ්‍රේණිය තෝරන්න</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {grades.map((grade) => (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                  selectedGrade === grade
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {grade}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedGrade} - Video Lessons</h2>
          <p className="text-gray-600">{currentVideos.length} videos available</p>
        </div>

        {currentVideos.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {currentVideos.map((video, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300">
                <div className="aspect-video bg-gray-200">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{video.title}</h3>
                  <p className="text-gray-600 text-sm">{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No videos available for {selectedGrade}</p>
          </div>
        )}
      </div>
    </div>
  );
}
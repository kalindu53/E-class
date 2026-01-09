import React, { useState, useEffect } from 'react';
import { LogOut, CheckCircle } from 'lucide-react';

export default function EnglishClassPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [currentUser, setCurrentUser] = useState('');
  const [role, setRole] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [watched, setWatched] = useState({});
  const [error, setError] = useState('');

  // 👥 USERS
  const users = {
    student1: { password: 'pass123', role: 'student', grade: 'Grade 1' },
    student2: { password: 'pass123', role: 'student', grade: 'Grade 2' },
    student3: { password: 'pass123', role: 'student', grade: 'Grade 5' },
    teacher: { password: 'teacher123', role: 'teacher' },
  };

  // 📝 ASSIGNMENTS (Google Form links)
  const assignments = {
    'Grade 1': [
      {
        title: 'Sample Assignment 1',
        link: 'https://docs.google.com/forms/d/e/1FAIpQLSf8DvLS115OKYum6ibB4Y7J0fwGNDUMB5Vsodm421oykr8JFg/viewform?usp=publish-editor',
      },
    ],
    'Grade 2': [
      {
        title: 'Sample Assignment 1',
        link: 'https://forms.gle/xxxxxxxxxxxx',
      },
    ],
    'Grade 5': [
      {
        title: 'Sample Assignment 1',
        link: 'https://forms.gle/xxxxxxxxxxxx',
      },
    ],
  };

  // 🎥 VIDEOS
  const videosByGrade = {
    'Grade 1': [
      { id: 'v1', yt: 'dQw4w9WgXcQ', title: 'ABC Song' },
    ],
    'Grade 2': [
      { id: 'v2', yt: 'dQw4w9WgXcQ', title: 'Reading Skills' },
    ],
    'Grade 5': [
      { id: 'v3', yt: 'dQw4w9WgXcQ', title: 'Grammar Lesson' },
    ],
  };

  const grades = Object.keys(videosByGrade);

  // 💾 Load attendance (using in-memory storage instead of localStorage)
  const [storageLoaded, setStorageLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading from storage on mount
    if (!storageLoaded) {
      setStorageLoaded(true);
    }
  }, [storageLoaded]);

  // 🔐 LOGIN
  const handleLogin = () => {
    const user = users[username];
    if (!user || user.password !== password) {
      setError('Invalid login');
      return;
    }

    setIsLoggedIn(true);
    setCurrentUser(username);
    setRole(user.role);
    setError('');

    if (user.role === 'student') {
      setSelectedGrade(user.grade);
    } else {
      setSelectedGrade(grades[0]);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setCurrentUser('');
    setRole('');
    setSelectedGrade('');
  };

  // 🔒 Lock grade for students
  useEffect(() => {
    if (role === 'student') {
      setSelectedGrade(users[currentUser]?.grade);
    }
  }, [role, currentUser]);

  const markWatched = (videoId) => {
    setWatched(prev => ({
      ...prev,
      [currentUser]: {
        ...(prev[currentUser] || {}),
        [videoId]: true,
      },
    }));
  };

  // ---------------- LOGIN PAGE ----------------
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <div className="bg-white p-8 rounded-2xl w-96 shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-3xl text-white">📚</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">English Class</h1>
            <p className="text-lg text-indigo-600 font-semibold">Anjana Rangajeewa</p>
          </div>

          <input
            placeholder="Username"
            className="w-full border-2 border-gray-300 p-3 mb-3 rounded-lg focus:outline-none focus:border-indigo-500 transition"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border-2 border-gray-300 p-3 mb-3 rounded-lg focus:outline-none focus:border-indigo-500 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          />

          {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

          <button
            onClick={handleLogin}
            className="w-full bg-indigo-600 text-white py-3 mt-2 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  // ---------------- DASHBOARD ----------------
  const videos = videosByGrade[selectedGrade];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">English Class Portal</h1>
            <p className="text-indigo-100 text-sm">by Anjana Rangajeewa</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-indigo-100">Welcome,</p>
              <p className="font-semibold">{currentUser}</p>
            </div>
            <button 
              onClick={handleLogout} 
              className="flex gap-2 items-center bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50 transition font-semibold"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">

        {/* 📝 ASSIGNMENTS SECTION */}
        {assignments[selectedGrade] && (
          <div className="bg-white p-6 rounded-xl shadow-lg mb-6 border-l-4 border-indigo-600">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
              <span>📝</span> Assignments – {selectedGrade}
            </h2>

            {assignments[selectedGrade].map((a, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-2 border-gray-200 p-4 rounded-lg mb-3 hover:border-indigo-400 transition bg-gradient-to-r from-white to-indigo-50"
              >
                <span className="font-semibold text-gray-800">{a.title}</span>

                <a
                  href={a.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold shadow-md hover:shadow-lg"
                >
                  Open Assignment
                </a>
              </div>
            ))}
          </div>
        )}

        {/* 🎥 VIDEOS */}
        <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
          <span>🎥</span> {selectedGrade} Videos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map(v => (
            <div key={v.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1">
              <iframe
                className="w-full aspect-video"
                src={`https://www.youtube.com/embed/${v.yt}`}
                allowFullScreen
                onLoad={() => markWatched(v.id)}
              ></iframe>

              <div className="p-4 flex justify-between items-center bg-gradient-to-r from-white to-purple-50">
                <span className="font-semibold text-gray-800">{v.title}</span>
                {watched[currentUser]?.[v.id] && (
                  <CheckCircle className="text-green-500" size={20} />
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
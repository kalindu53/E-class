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

  // 💾 Load attendance
  useEffect(() => {
    const data = localStorage.getItem('attendance');
    if (data) setWatched(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem('attendance', JSON.stringify(watched));
  }, [watched]);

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
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded w-80 shadow">
          <h1 className="text-xl font-bold text-center mb-4">Login</h1>

          <input
            placeholder="Username"
            className="w-full border p-2 mb-2"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 mb-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-600">{error}</p>}

          <button
            onClick={handleLogin}
            className="w-full bg-indigo-600 text-white py-2 mt-2"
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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-indigo-600 text-white p-4 flex justify-between">
        <h1>English Class Portal</h1>
        <button onClick={handleLogout} className="flex gap-2">
          <LogOut size={16} /> Logout
        </button>
      </header>

      <div className="max-w-6xl mx-auto p-6">

        {/* 📝 ASSIGNMENTS SECTION */}
        {assignments[selectedGrade] && (
          <div className="bg-white p-4 rounded shadow mb-6">
            <h2 className="text-lg font-semibold mb-3">
              📝 Assignments – {selectedGrade}
            </h2>

            {assignments[selectedGrade].map((a, i) => (
              <div
                key={i}
                className="flex justify-between items-center border p-3 rounded mb-2"
              >
                <span className="font-medium">{a.title}</span>

                <a
                  href={a.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                >
                  Open Assignment
                </a>
              </div>
            ))}
          </div>
        )}

        {/* 🎥 VIDEOS */}
        <h2 className="text-xl font-bold mb-4">{selectedGrade} Videos</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map(v => (
            <div key={v.id} className="bg-white rounded shadow">
              <iframe
                className="w-full aspect-video"
                src={`https://www.youtube.com/embed/${v.yt}`}
                allowFullScreen
                onLoad={() => markWatched(v.id)}
              ></iframe>

              <div className="p-3 flex justify-between items-center">
                <span>{v.title}</span>
                {watched[currentUser]?.[v.id] && (
                  <CheckCircle className="text-green-500" size={18} />
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

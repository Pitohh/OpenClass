import React, { useState, useEffect } from 'react';
import { Users, BookOpen, CheckCircle, Clock, BarChart3, MessageSquare, Plus, Send, Eye, Play, Award, Target, TrendingUp, X, QrCode, Share2, FileText, Download } from 'lucide-react';

// API simulée - À remplacer par de vraies API quand le backend sera prêt
const api = {
  // Authentification
  login: async (credentials) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    if (credentials.accessCode) {
      return { 
        user: { 
          id: 1, 
          name: 'Alice Mballa', 
          phone: '+237 677 12 34 56',
          role: 'student', 
          classId: 1,
          joinedVia: 'qr'
        },
        token: 'fake-student-token'
      };
    }
    return { 
      user: { 
        id: 2, 
        name: 'Prof. Jean Dupont', 
        role: credentials.isCoordinator ? 'coordinator' : 'teacher',
        email: credentials.email
      },
      token: 'fake-teacher-token'
    };
  },

  // Inscription légère
  enrollStudent: async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      success: true,
      token: 'student-token-' + Date.now(),
      user: {
        id: Date.now(),
        name: data.name,
        phone: data.phone_number,
        role: 'student',
        classId: 1
      },
      message: `Bienvenue ${data.name} dans Open Class ! Vous êtes inscrit(e) avec succès.`
    };
  },

  // Classes
  getClasses: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      { 
        id: 1, 
        name: 'Administration Publique 101',
        code: 'AP-2024-A', 
        accessCode: 'AX7B9P',
        studentCount: 78,
        description: 'Formation en théorie des organisations',
        createdAt: '2024-11-15'
      },
      { 
        id: 2, 
        name: 'Gestion des Services',
        code: 'GS-2024-B', 
        accessCode: 'GH3K2M',
        studentCount: 65,
        description: 'Accueil et service aux usagers',
        createdAt: '2024-11-20'
      }
    ];
  },

  createClass: async (name, description) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    return {
      id: Date.now(),
      name,
      code,
      accessCode: code,
      studentCount: 0,
      description,
      createdAt: new Date().toISOString()
    };
  },

  joinClass: async (accessCode) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    if (accessCode === 'AX7B9P' || accessCode === 'GH3K2M') {
      return {
        success: true,
        class: {
          id: 1,
          name: 'Administration Publique 101',
          code: accessCode
        }
      };
    }
    throw new Error('Code invalide');
  },

  // Devoirs/Activités
  getAssignments: async (classId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      { 
        id: 1, 
        title: 'Quiz: Théorie des organisations', 
        description: 'Évaluation des connaissances de base',
        type: 'quiz',
        dueDate: '2024-12-20', 
        status: 'active',
        linkedCompetencies: ['Comprendre les structures organisationnelles']
      },
      { 
        id: 2, 
        title: 'Situation: Accueil usager mécontent', 
        description: 'Mise en situation professionnelle',
        type: 'situation',
        dueDate: '2024-12-25', 
        status: 'active',
        linkedCompetencies: ['Communication professionnelle', 'Gestion de conflit']
      },
    ];
  },

  submitAssignment: async (assignmentId, content) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { 
      success: true, 
      submittedAt: new Date(),
      score: Math.floor(Math.random() * 30) + 70 // Score entre 70-100
    };
  },

  // Quiz en direct
  createLiveQuiz: async (data) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    return { 
      id: Date.now(), 
      ...data, 
      access_code: code,
      isActive: true,
      startedAt: new Date()
    };
  },

  getLiveQuizStats: async (quizId) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return {
      total: 78,
      responses: Math.floor(Math.random() * 30) + 50,
      correct: Math.floor(Math.random() * 40) + 35
    };
  },

  stopLiveQuiz: async (quizId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { success: true };
  },

  // Pulse Check (sondages rapides)
  createPulseCheck: async (data) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return { id: Date.now(), ...data, isActive: true };
  },

  getPulseResults: async (pulseId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      { answer: 'Oui', count: 45 },
      { answer: 'Non', count: 12 },
      { answer: 'Pas sûr', count: 21 }
    ];
  },

  // Compétences
  getStudentCompetencies: async (studentId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      { 
        id: 1, 
        name: 'Communication professionnelle',
        mastery_percentage: 85,
        indicator: '🟢',
        activities_completed: 5
      },
      { 
        id: 2, 
        name: 'Gestion de conflit',
        mastery_percentage: 65,
        indicator: '🟡',
        activities_completed: 3
      },
      { 
        id: 3, 
        name: 'Traitement administratif',
        mastery_percentage: 40,
        indicator: '🔴',
        activities_completed: 2
      }
    ];
  },

  getModuleCompetencies: async (moduleId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        student_name: 'Alice Mballa',
        competencies: [
          { name: 'Communication', mastery_indicator: '🟢', percentage: 85 },
          { name: 'Gestion conflit', mastery_indicator: '🟡', percentage: 65 },
          { name: 'Traitement admin', mastery_indicator: '🔴', percentage: 40 }
        ]
      },
      {
        student_name: 'Bob Martin',
        competencies: [
          { name: 'Communication', mastery_indicator: '🟢', percentage: 90 },
          { name: 'Gestion conflit', mastery_indicator: '🟢', percentage: 80 },
          { name: 'Traitement admin', mastery_indicator: '🟡', percentage: 60 }
        ]
      }
    ];
  }
};

const OpenClass = () => {
  const [user, setUser] = useState(null);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [activePulse, setActivePulse] = useState(null);
  const [pulseResults, setPulseResults] = useState([]);
  const [liveQuiz, setLiveQuiz] = useState(null);
  const [quizStats, setQuizStats] = useState({ total: 0, responses: 0, correct: 0 });
  const [loading, setLoading] = useState(false);
  const [showCreateClass, setShowCreateClass] = useState(false);
  const [showJoinClass, setShowJoinClass] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [competencies, setCompetencies] = useState([]);

  // Formulaire de connexion
  const LoginForm = () => {
    const [isTeacher, setIsTeacher] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [accessCode, setAccessCode] = useState('');
    const [isCoordinator, setIsCoordinator] = useState(false);

    const handleLogin = async () => {
      setLoading(true);
      try {
        const credentials = isTeacher 
          ? { email, password, isCoordinator } 
          : { accessCode };
        const response = await api.login(credentials);
        setUser(response.user);
      } catch (error) {
        alert('Erreur de connexion');
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Open Class
            </h1>
            <p className="text-gray-600">Inscription Légère • Suivi par Compétences</p>
            <p className="text-xs text-gray-500 mt-1">Version 2.0</p>
          </div>

          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setIsTeacher(true)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                isTeacher ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Enseignant
            </button>
            <button
              onClick={() => setIsTeacher(false)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                !isTeacher ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Étudiant
            </button>
          </div>

          <div className="space-y-4">
            {isTeacher ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="professeur@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="••••••••"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="coordinator"
                    checked={isCoordinator}
                    onChange={(e) => setIsCoordinator(e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="coordinator" className="text-sm text-gray-700">
                    Je suis coordinateur de module
                  </label>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Code d'accès</label>
                  <input
                    type="text"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-center text-lg font-mono"
                    placeholder="AX7B9P"
                  />
                  <p className="text-xs text-gray-500 mt-2">Entrez le code fourni par votre enseignant</p>
                </div>
                <button
                  onClick={() => setShowEnrollModal(true)}
                  className="w-full text-indigo-600 text-sm hover:underline"
                >
                  Première visite ? Inscrivez-vous rapidement
                </button>
              </>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </div>
        </div>

        {showEnrollModal && (
          <EnrollmentModal 
            onClose={() => setShowEnrollModal(false)}
            onEnroll={(userData) => {
              setUser(userData.user);
              setShowEnrollModal(false);
            }}
          />
        )}
      </div>
    );
  };

  // Modal d'inscription légère
  const EnrollmentModal = ({ onClose, onEnroll }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [classCode, setClassCode] = useState('');
    const [enrollLoading, setEnrollLoading] = useState(false);
    const [error, setError] = useState('');

    const handleEnroll = async (e) => {
      e.preventDefault();
      setEnrollLoading(true);
      setError('');
      try {
        const response = await api.enrollStudent({
          name,
          phone_number: phone,
          class_code: classCode,
          joined_via: 'manual'
        });
        onEnroll(response);
      } catch (err) {
        setError('Code de classe invalide');
      } finally {
        setEnrollLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Inscription rapide</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleEnroll} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Alice Mballa"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Numéro de téléphone *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+237 677 12 34 56"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Code de classe *</label>
              <input
                type="text"
                value={classCode}
                onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                placeholder="AX7B9P"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 font-mono text-center"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={enrollLoading}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={enrollLoading}
                className="flex-1 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:opacity-50"
              >
                {enrollLoading ? 'Inscription...' : "S'inscrire"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Dashboard Enseignant
  const TeacherDashboard = () => {
    const [showNewAssignment, setShowNewAssignment] = useState(false);
    const [showNewPulse, setShowNewPulse] = useState(false);
    const [showNewQuiz, setShowNewQuiz] = useState(false);
    const [newAssignment, setNewAssignment] = useState({ title: '', description: '', dueDate: '' });
    const [pulseQuestion, setPulseQuestion] = useState('');
    const [pulseOptions, setPulseOptions] = useState(['Oui', 'Non', 'Pas sûr']);

    useEffect(() => {
      loadData();
    }, []);

    const loadData = async () => {
      const classesData = await api.getClasses();
      setClasses(classesData);
      if (classesData.length > 0) {
        setSelectedClass(classesData[0]);
        const assignmentsData = await api.getAssignments(classesData[0].id);
        setAssignments(assignmentsData);
      }
    };

    const handleCreateClass = async (name, description) => {
      const newClass = await api.createClass(name, description);
      setClasses([newClass, ...classes]);
      setShowCreateClass(false);
    };

    const handleCreateAssignment = async () => {
      const newItem = { ...newAssignment, id: Date.now(), status: 'active', type: 'assignment' };
      setAssignments([newItem, ...assignments]);
      setNewAssignment({ title: '', description: '', dueDate: '' });
      setShowNewAssignment(false);
    };

    const handleCreatePulse = async () => {
      const pulse = await api.createPulseCheck({ 
        question: pulseQuestion, 
        options: pulseOptions, 
        classId: selectedClass?.id 
      });
      setActivePulse(pulse);
      setPulseQuestion('');
      setShowNewPulse(false);
      setTimeout(loadPulseResults, 2000);
    };

    const loadPulseResults = async () => {
      if (activePulse) {
        const results = await api.getPulseResults(activePulse.id);
        setPulseResults(results);
      }
    };

    const handleLaunchQuiz = async (quizData) => {
      const quiz = await api.createLiveQuiz(quizData);
      setLiveQuiz(quiz);
      const interval = setInterval(async () => {
        const stats = await api.getLiveQuizStats(quiz.id);
        setQuizStats(stats);
      }, 3000);
      return () => clearInterval(interval);
    };

    const handleStopQuiz = async () => {
      await api.stopLiveQuiz(liveQuiz.id);
      setLiveQuiz(null);
      setQuizStats({ total: 0, responses: 0, correct: 0 });
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Open Class - Enseignant</h1>
                <p className="text-sm text-gray-600">{user.name}</p>
              </div>
            </div>
            <button
              onClick={() => setUser(null)}
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              Déconnexion
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Sélection de classe */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Mes classes</h2>
              <button
                onClick={() => setShowCreateClass(true)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                <Plus size={18} />
                Nouvelle classe
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {classes.map((cls) => (
                <div
                  key={cls.id}
                  onClick={() => setSelectedClass(cls)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                    selectedClass?.id === cls.id
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 bg-white hover:border-indigo-300'
                  }`}
                >
                  <h3 className="font-semibold text-gray-800 mb-2">{cls.name}</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{cls.studentCount} étudiants</span>
                    <span className="font-mono text-indigo-600 font-bold">{cls.accessCode}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedClass && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Colonne gauche: Devoirs */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Activités</h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowNewQuiz(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm"
                    >
                      <Play size={16} />
                      Quiz Live
                    </button>
                    <button
                      onClick={() => setShowNewAssignment(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
                    >
                      <Plus size={16} />
                      Devoir
                    </button>
                  </div>
                </div>

                {/* Quiz en direct actif */}
                {liveQuiz && (
                  <LiveQuizControl 
                    quiz={liveQuiz}
                    stats={quizStats}
                    onStop={handleStopQuiz}
                    loading={loading}
                  />
                )}

                {/* Formulaire nouveau devoir */}
                {showNewAssignment && (
                  <div className="bg-white p-4 rounded-xl shadow-sm border mb-4">
                    <h3 className="font-semibold text-gray-800 mb-3">Nouveau devoir</h3>
                    <input
                      type="text"
                      placeholder="Titre du devoir"
                      value={newAssignment.title}
                      onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 focus:ring-2 focus:ring-indigo-500"
                    />
                    <textarea
                      placeholder="Description"
                      value={newAssignment.description}
                      onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 h-20 focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="date"
                      value={newAssignment.dueDate}
                      onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={handleCreateAssignment}
                        className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
                      >
                        Créer
                      </button>
                      <button
                        onClick={() => setShowNewAssignment(false)}
                        className="px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                )}

                {/* Liste des devoirs */}
                <div className="space-y-3">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="bg-white p-4 rounded-xl shadow-sm border">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                        <span className={`text-xs px-2 py-1 rounded ${
                          assignment.type === 'quiz' ? 'bg-green-100 text-green-700' :
                          assignment.type === 'situation' ? 'bg-purple-100 text-purple-700' :
                          'bg-blue-100 text-indigo-700'
                        }`}>
                          {assignment.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{assignment.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {assignment.dueDate}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          45/78 soumis
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Colonne droite: Pulse Check */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Pulse Check</h2>
                  {!activePulse && (
                    <button
                      onClick={() => setShowNewPulse(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
                    >
                      <Plus size={16} />
                      Sondage
                    </button>
                  )}
                </div>

                {/* Formulaire nouveau pulse */}
                {showNewPulse && (
                  <div className="bg-white p-4 rounded-xl shadow-sm border mb-4">
                    <h3 className="font-semibold text-gray-800 mb-3">Nouveau Pulse Check</h3>
                    <input
                      type="text"
                      placeholder="Question..."
                      value={pulseQuestion}
                      onChange={(e) => setPulseQuestion(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-purple-500"
                    />
                    <div className="flex gap-2 mb-3">
                      <button
                        onClick={handleCreatePulse}
                        className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
                      >
                        Lancer
                      </button>
                      <button
                        onClick={() => setShowNewPulse(false)}
                        className="px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                )}

                {/* Résultats pulse */}
                {activePulse && (
                  <div className="bg-white p-6 rounded-xl shadow-sm border">
                    <h3 className="font-semibold text-gray-800 mb-4">{activePulse.question}</h3>
                    <div className="space-y-3">
                      {pulseResults.map((result, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-700">{result.answer}</span>
                            <span className="font-semibold text-gray-800">{result.count}</span>
                          </div>
                          <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-purple-600 h-full transition-all duration-500"
                              style={{ width: `${(result.count / 78) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-4 text-center">
                      {pulseResults.reduce((sum, r) => sum + r.count, 0)} / 78 réponses
                    </p>
                  </div>
                )}

                {!activePulse && !showNewPulse && (
                  <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
                    <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-600">Aucun sondage actif</p>
                    <p className="text-sm text-gray-500">Créez un Pulse Check pour obtenir un retour instantané</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {showCreateClass && (
          <CreateClassModal
            onClose={() => setShowCreateClass(false)}
            onCreate={handleCreateClass}
            loading={loading}
          />
        )}

        {showNewQuiz && (
          <QuizTemplateSelector
            onClose={() => setShowNewQuiz(false)}
            onLaunch={handleLaunchQuiz}
            loading={loading}
          />
        )}
      </div>
    );
  };

  // Dashboard Étudiant
  const StudentDashboard = () => {
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [submissionContent, setSubmissionContent] = useState('');
    const [myPulseAnswer, setMyPulseAnswer] = useState(null);
    const [myCompetencies, setMyCompetencies] = useState([]);

    useEffect(() => {
      loadData();
    }, []);

    const loadData = async () => {
      if (user.classId) {
        const assignmentsData = await api.getAssignments(user.classId);
        setAssignments(assignmentsData);
        checkActivePulse();
        const competenciesData = await api.getStudentCompetencies(user.id);
        setMyCompetencies(competenciesData);
      }
    };

    const checkActivePulse = () => {
      setActivePulse({
        id: 1,
        question: 'Avez-vous compris le concept expliqué ?',
        options: ['Oui', 'Non', 'Pas sûr']
      });
    };

    const handleSubmit = async () => {
      const result = await api.submitAssignment(selectedAssignment.id, submissionContent);
      alert(`Devoir soumis avec succès ! Score: ${result.score}%`);
      setSelectedAssignment(null);
      setSubmissionContent('');
    };

    const handlePulseResponse = async (answer) => {
      setMyPulseAnswer(answer);
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Open Class - Étudiant</h1>
                <p className="text-sm text-gray-600">{user.name}</p>
              </div>
            </div>
            <button
              onClick={() => setUser(null)}
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              Déconnexion
            </button>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-6">
          {/* Pulse Check actif */}
          {activePulse && !myPulseAnswer && (
            <div className="bg-purple-50 border-2 border-purple-200 p-6 rounded-xl mb-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-purple-900">Sondage en cours</h3>
              </div>
              <p className="text-gray-800 mb-4">{activePulse.question}</p>
              <div className="flex gap-3">
                {activePulse.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePulseResponse(option)}
                    className="flex-1 bg-white border-2 border-purple-300 text-purple-700 py-3 rounded-lg font-medium hover:bg-purple-100 transition"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {myPulseAnswer && (
            <div className="bg-green-50 border-2 border-green-200 p-4 rounded-xl mb-6 text-center">
              <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-green-800 font-medium">Merci pour votre réponse: {myPulseAnswer}</p>
            </div>
          )}

          {/* Compétences */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Mes compétences</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {myCompetencies.map((comp) => (
                <div key={comp.id} className="bg-white p-4 rounded-xl shadow-sm border">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm">{comp.name}</h3>
                    <span className="text-2xl">{comp.indicator}</span>
                  </div>
                  <div className="mb-2">
                    <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          comp.mastery_percentage >= 80 ? 'bg-green-500' :
                          comp.mastery_percentage >= 60 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${comp.mastery_percentage}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">
                    {comp.mastery_percentage}% • {comp.activities_completed} activités
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Devoirs */}
          <h2 className="text-xl font-bold text-gray-800 mb-4">Mes devoirs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignments.map((assignment) => (
              <div
                key={assignment.id}
                className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition cursor-pointer"
                onClick={() => setSelectedAssignment(assignment)}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">À faire</span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{assignment.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  Date limite: {assignment.dueDate}
                </div>
                {assignment.linkedCompetencies && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {assignment.linkedCompetencies.map((comp, idx) => (
                      <span key={idx} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded">
                        {comp}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Modal de soumission */}
          {selectedAssignment && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedAssignment.title}</h2>
                <p className="text-gray-600 mb-4">{selectedAssignment.description}</p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Votre réponse</label>
                  <textarea
                    value={submissionContent}
                    onChange={(e) => setSubmissionContent(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg h-40 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="Écrivez votre réponse ici..."
                  />

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleSubmit}
                      className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Soumettre
                    </button>
                    <button
                      onClick={() => setSelectedAssignment(null)}
                      className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Dashboard Coordinateur
  const CoordinatorDashboard = () => {
    const [moduleCompetencies, setModuleCompetencies] = useState([]);
    const [selectedModule, setSelectedModule] = useState(null);

    useEffect(() => {
      loadModuleData();
    }, []);

    const loadModuleData = async () => {
      const data = await api.getModuleCompetencies(1);
      setModuleCompetencies(data);
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-purple-600 p-2 rounded-lg">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Open Class - Coordinateur</h1>
                <p className="text-sm text-gray-600">{user.name}</p>
              </div>
            </div>
            <button
              onClick={() => setUser(null)}
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              Déconnexion
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Vue Module</h2>
            <p className="text-gray-600">Suivi des compétences par étudiant</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Étudiant
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Communication
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gestion conflit
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Traitement admin
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {moduleCompetencies.map((student, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{student.student_name}</div>
                      </td>
                      {student.competencies.map((comp, cidx) => (
                        <td key={cidx} className="px-6 py-4 whitespace-nowrap text-center">
                          <div className="flex flex-col items-center">
                            <span className="text-2xl mb-1">{comp.mastery_indicator}</span>
                            <span className="text-xs text-gray-600">{comp.percentage}%</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Composants auxiliaires
  const LiveQuizControl = ({ quiz, stats, onStop, loading }) => {
    const participation = stats.total > 0 ? Math.round((stats.responses / stats.total) * 100) : 0;
    const accuracy = stats.responses > 0 ? Math.round((stats.correct / stats.responses) * 100) : 0;

    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border mb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{quiz.title}</h3>
            <p className="text-sm text-gray-600 mt-1">Code: <span className="font-mono font-bold text-indigo-600">{quiz.access_code}</span></p>
          </div>
          <button 
            onClick={onStop} 
            disabled={loading} 
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50"
          >
            Terminer
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-indigo-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Users className="text-indigo-600" size={16} />
              <span className="text-xs font-medium text-indigo-900">Participation</span>
            </div>
            <p className="text-2xl font-bold text-indigo-600">{participation}%</p>
            <p className="text-xs text-indigo-700">{stats.responses}/{stats.total}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle className="text-green-600" size={16} />
              <span className="text-xs font-medium text-green-900">Réussite</span>
            </div>
            <p className="text-2xl font-bold text-green-600">{accuracy}%</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="text-purple-600" size={16} />
              <span className="text-xs font-medium text-purple-900">Temps moy.</span>
            </div>
            <p className="text-2xl font-bold text-purple-600">23s</p>
          </div>
        </div>

        <div className="bg-gray-100 rounded-full h-3 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-500" 
            style={{ width: `${participation}%` }}
          />
        </div>
      </div>
    );
  };

  const QuizTemplateSelector = ({ onClose, onLaunch, loading }) => {
    const templates = [
      { title: 'Quiz Théorie des organisations', questions: 10, duration: '15 min' },
      { title: 'Évaluation Communication', questions: 8, duration: '10 min' },
      { title: 'Test Accueil usagers', questions: 12, duration: '20 min' }
    ];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Lancer un Quiz Live</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-3">
            {templates.map((template, idx) => (
              <div 
                key={idx}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition"
              >
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{template.title}</h4>
                  <p className="text-sm text-gray-600">{template.questions} questions • {template.duration}</p>
                </div>
                <button 
                  onClick={() => {
                    onLaunch({ title: template.title, classId: 1 });
                    onClose();
                  }}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
                >
                  <Play size={18} />
                  Lancer
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const CreateClassModal = ({ onClose, onCreate, loading }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!name.trim()) {
        setError('Le nom de la classe est requis');
        return;
      }
      onCreate(name, description);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">Créer une nouvelle classe</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom de la classe *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Théorie des organisations"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description (optionnel)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez brièvement le contenu du cours..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 h-24 resize-none"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:opacity-50"
              >
                {loading ? 'Création...' : 'Créer'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Rendu principal
  if (!user) {
    return <LoginForm />;
  }

  if (user.role === 'coordinator') {
    return <CoordinatorDashboard />;
  }

  return user.role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />;
};

export default OpenClass;

import React, { useState, useEffect } from 'react';
import { Users, BookOpen, CheckCircle, Clock, BarChart3, Plus, Send, Eye, Play, Award, Target, X, QrCode } from 'lucide-react';

// API simulée
const api = {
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
      message: `Bienvenue ${data.name} dans Open Class !`
    };
  },

  getClasses: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      { 
        id: 1, 
        name: 'Administration Publique 101',
        code: 'AP-2024-A', 
        accessCode: 'AX7B9P',
        studentCount: 78,
      },
      { 
        id: 2, 
        name: 'Gestion des Services',
        code: 'GS-2024-B', 
        accessCode: 'GH3K2M',
        studentCount: 65,
      }
    ];
  },

  getAssignments: async (classId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      { 
        id: 1, 
        title: 'Quiz: Théorie des organisations', 
        type: 'quiz',
        dueDate: '2024-12-20', 
      },
      { 
        id: 2, 
        title: 'Situation: Accueil usager', 
        type: 'situation',
        dueDate: '2024-12-25', 
      },
    ];
  },

  getStudentCompetencies: async (studentId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      { 
        id: 1, 
        name: 'Communication professionnelle',
        mastery_percentage: 85,
        indicator: '🟢',
      },
      { 
        id: 2, 
        name: 'Gestion de conflit',
        mastery_percentage: 65,
        indicator: '🟡',
      },
      { 
        id: 3, 
        name: 'Traitement administratif',
        mastery_percentage: 40,
        indicator: '🔴',
      }
    ];
  },
};

const OpenClass = () => {
  const [user, setUser] = useState(null);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [competencies, setCompetencies] = useState([]);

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
                  className="w-full text-indigo-600 text-sm hover:underline font-medium"
                >
                  🚀 Première visite ? Inscrivez-vous en 30 secondes !
                </button>
              </>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition disabled:opacity-50"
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

  const EnrollmentModal = ({ onClose, onEnroll }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [classCode, setClassCode] = useState('');
    const [enrollLoading, setEnrollLoading] = useState(false);

    const handleEnroll = async (e) => {
      e.preventDefault();
      setEnrollLoading(true);
      try {
        const response = await api.enrollStudent({
          name,
          phone_number: phone,
          class_code: classCode,
        });
        onEnroll(response);
      } catch (err) {
        alert('Code de classe invalide');
      } finally {
        setEnrollLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Inscription Express</h3>
              <p className="text-sm text-gray-600">Seulement nom + téléphone !</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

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

            <div className="bg-indigo-50 p-3 rounded-lg">
              <p className="text-xs text-indigo-700">
                ✨ <strong>Pas besoin d'email !</strong> C'est ça, l'inscription légère Open Class.
              </p>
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
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
              >
                {enrollLoading ? 'Inscription...' : "S'inscrire"}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const TeacherDashboard = () => {
    useEffect(() => {
      api.getClasses().then(setClasses);
    }, []);

    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold mb-4">Dashboard Enseignant</h1>
        <p>Bienvenue {user.name}</p>
        <div className="mt-6 grid gap-4">
          {classes.map(cls => (
            <div key={cls.id} className="card">
              <h3 className="font-bold">{cls.name}</h3>
              <p>Code: {cls.accessCode}</p>
              <p>{cls.studentCount} étudiants</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const StudentDashboard = () => {
    useEffect(() => {
      if (user.classId) {
        api.getAssignments(user.classId).then(setAssignments);
        api.getStudentCompetencies(user.id).then(setCompetencies);
      }
    }, []);

    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold mb-4">Dashboard Étudiant</h1>
        <p>Bienvenue {user.name}</p>
        
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">Mes compétences</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {competencies.map(comp => (
              <div key={comp.id} className="card">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-sm">{comp.name}</h3>
                  <span className="text-2xl">{comp.indicator}</span>
                </div>
                <div className="mt-2 bg-gray-200 h-2 rounded-full">
                  <div 
                    className={`h-full rounded-full ${
                      comp.mastery_percentage >= 80 ? 'bg-green-500' :
                      comp.mastery_percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${comp.mastery_percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-1">{comp.mastery_percentage}%</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">Mes devoirs</h2>
          <div className="grid gap-4">
            {assignments.map(assignment => (
              <div key={assignment.id} className="card">
                <h3 className="font-semibold">{assignment.title}</h3>
                <p className="text-sm text-gray-600">Date limite: {assignment.dueDate}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const CoordinatorDashboard = () => {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold mb-4">Dashboard Coordinateur</h1>
        <p>Bienvenue {user.name}</p>
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">Vue Module - Communication Professionnelle</h2>
          <p className="text-gray-600">Supervision de toutes les classes du module</p>
        </div>
      </div>
    );
  };

  if (!user) {
    return <LoginForm />;
  }

  if (user.role === 'coordinator') {
    return <CoordinatorDashboard />;
  }

  return user.role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />;
};

export default OpenClass;

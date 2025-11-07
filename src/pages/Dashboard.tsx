import React, { useState, useEffect } from "react";
import {
  Star,
  Search,
  MapPin,
  Award,
  Clock,
  Users,
  TrendingUp,
  Heart,
  Brain,
  Eye,
  Bone,
  Stethoscope,
  BarChart3,
  CheckCircle,
  MessageSquare,
  Activity,
  ChartBarBig,
} from "lucide-react";

const specialtyLabels = {
  general_practice: "General Practice",
  pediatrics: "Pediatrics",
  cardiology: "Cardiology",
  dermatology: "Dermatology",
  neurology: "Neurology",
  orthopedics: "Orthopedics",
  psychiatry: "Psychiatry",
  gynecology: "Gynecology",
  ophthalmology: "Ophthalmology",
  ent: "ENT",
  oncology: "Oncology",
  gastroenterology: "Gastroenterology",
};

const specialtyIcons = {
  general_practice: Stethoscope,
  pediatrics: Users,
  cardiology: Heart,
  dermatology: Star,
  neurology: Brain,
  orthopedics: Bone,
  psychiatry: Brain,
  gynecology: Heart,
  ophthalmology: Eye,
  ent: Users,
  oncology: TrendingUp,
  gastroenterology: Activity,
};

const DoctorRecommendationSystem = () => {
  const generateDoctors = () => {
    const firstNames = [
      "Ahmad",
      "Budi",
      "Citra",
      "Dewi",
      "Eko",
      "Fitri",
      "Gilang",
      "Hana",
      "Indra",
      "Joko",
    ];
    const lastNames = ["Wijaya", "Santoso", "Permata", "Hartono", "Kusuma"];
    const hospitals = [
      "RS Premier Jakarta",
      "RS Siloam",
      "RS Medika",
      "RS Harapan Kita",
      "RS Bunda",
    ];
    const locations = [
      "Jakarta Selatan",
      "Jakarta Pusat",
      "Jakarta Barat",
      "Tangerang",
      "Bekasi",
    ];
    const specialties = Object.keys(specialtyLabels);

    const doctors = [];
    for (let i = 1; i <= 50; i++) {
      const firstName =
        firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const specialty =
        specialties[Math.floor(Math.random() * specialties.length)];
      const rating = (Math.random() * 1.5 + 3.5).toFixed(1);
      const reviewCount = Math.floor(Math.random() * 250) + 20;
      const experience = Math.floor(Math.random() * 25) + 3;
      const price = Math.floor(Math.random() * 400000) + 200000;
      const verified = Math.random() > 0.3;
      const gender = Math.random() > 0.5 ? "male" : "female";
      const photoId = Math.floor(Math.random() * 100);
      const responseHours = [1, 2, 3, 4];
      const randomResponse =
        responseHours[Math.floor(Math.random() * responseHours.length)];

      doctors.push({
        id: i,
        name: `Dr. ${firstName} ${lastName}`,
        specialty: specialty,
        hospital: hospitals[Math.floor(Math.random() * hospitals.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        rating: parseFloat(rating),
        reviewCount: reviewCount,
        experience: `${experience} tahun`,
        responseTime: `< ${randomResponse} jam`,
        consultationPrice: price,
        verified: verified,
        image: `https://randomuser.me/api/portraits/${
          gender === "male" ? "men" : "women"
        }/${photoId}.jpg`,
        totalConsultations: Math.floor(Math.random() * 8000) + 1000,
        satisfactionRate: Math.floor(Math.random() * 20) + 80,
      });
    }
    return doctors;
  };

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [showRegister, setShowRegister] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    role: "patient",
  });
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRole, setCurrentRole] = useState("patient");
  const [doctors] = useState(generateDoctors());
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    complaint: "",
    paymentMethod: "credit_card",
  });
  const [bookingHistory, setBookingHistory] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [reviews, setReviews] = useState({});
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    rating: 5,
    comment: "",
    bookingId: null,
  });
  const [patientInsights, setPatientInsights] = useState({
    totalBookings: 0,
    completedBookings: 0,
    averageRating: 0,
    favoriteSpecialty: "",
  });
  const [doctorInsights, setDoctorInsights] = useState({
    totalPatients: 0,
    pendingBookings: 0,
    averageRating: 0,
    revenue: 0,
  });

  useEffect(() => {
    const initialNotifications = [];
    if (currentRole === "patient") {
      initialNotifications.push(
        {
          id: 1,
          type: "info",
          message: "Selamat datang! Mulai cari dokter terbaik untuk Anda",
          time: "5 menit lalu",
          read: false,
        },
        {
          id: 2,
          type: "success",
          message: "Profil Anda telah dilengkapi",
          time: "1 hari lalu",
          read: true,
        }
      );
    } else if (currentRole === "doctor") {
      initialNotifications.push(
        {
          id: 1,
          type: "info",
          message: "Ada 3 pasien menunggu konfirmasi jadwal",
          time: "10 menit lalu",
          read: false,
        },
        {
          id: 2,
          type: "success",
          message: "Anda mendapat review 5 bintang baru!",
          time: "2 jam lalu",
          read: false,
        }
      );
    } else if (currentRole === "admin") {
      initialNotifications.push(
        {
          id: 1,
          type: "warning",
          message: "Ada 5 dokter baru menunggu verifikasi",
          time: "30 menit lalu",
          read: false,
        },
        {
          id: 2,
          type: "info",
          message: "Total booking hari ini: 45 konsultasi",
          time: "1 jam lalu",
          read: false,
        },
        {
          id: 3,
          type: "success",
          message: "Sistem backup berhasil dilakukan",
          time: "3 jam lalu",
          read: true,
        }
      );
    }
    setNotifications(initialNotifications);

    const initialReviews = {};
    doctors.forEach((doctor) => {
      initialReviews[doctor.id] = [
        {
          id: 1,
          name: "Pasien A",
          rating: 5,
          comment: "Dokter sangat profesional!",
          date: "2 hari lalu",
        },
        {
          id: 2,
          name: "Pasien B",
          rating: 4,
          comment: "Pelayanan bagus",
          date: "1 minggu lalu",
        },
      ];
    });
    setReviews(initialReviews);

    // Calculate insights
    if (currentRole === "patient") {
      const completed = bookingHistory.filter(
        (b) => b.status === "completed"
      ).length;
      const ratings = bookingHistory
        .filter((b) => b.feedback)
        .map((b) => b.feedback.rating);
      const avgRating =
        ratings.length > 0
          ? ratings.reduce((a, b) => a + b, 0) / ratings.length
          : 0;

      setPatientInsights({
        totalBookings: bookingHistory.length,
        completedBookings: completed,
        averageRating: avgRating,
        favoriteSpecialty:
          bookingHistory.length > 0 ? bookingHistory[0].doctor.specialty : "",
      });
    } else if (currentRole === "doctor") {
      const pending = bookingHistory.filter(
        (b) => b.status === "pending"
      ).length;
      const totalRevenue = bookingHistory
        .filter((b) => b.status === "completed")
        .reduce((sum, b) => sum + b.totalPrice, 0);

      setDoctorInsights({
        totalPatients: bookingHistory.length,
        pendingBookings: pending,
        averageRating: 4.8,
        revenue: totalRevenue,
      });
    }
  }, [currentRole, doctors, bookingHistory]);

  const markNotificationAsRead = (id) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const demoUsers = {
    "patient@test.com": {
      password: "patient123",
      role: "patient",
      name: "John Doe",
    },
    "doctor@test.com": {
      password: "doctor123",
      role: "doctor",
      name: "Dr. Jane Smith",
    },
    "admin@test.com": {
      password: "admin123",
      role: "admin",
      name: "Admin User",
    },
  };

  const handleLogin = () => {
    const user = demoUsers[loginData.email];

    if (!user) {
      alert("❌ Email tidak ditemukan!");
      return;
    }

    if (user.password !== loginData.password) {
      alert("❌ Password salah!");
      return;
    }

    if (user.role !== loginData.role) {
      alert(`❌ Email ini terdaftar sebagai ${user.role}!`);
      return;
    }

    setCurrentUser(user);
    setCurrentRole(user.role);
    setIsLoggedIn(true);
    alert(`✅ Selamat datang, ${user.name}!`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setShowLogin(true);
    setLoginData({ email: "", password: "", role: "patient" });
    setCurrentPage("home");
  };

  const handleBooking = () => {
    if (
      selectedDoctor &&
      bookingData.date &&
      bookingData.time &&
      bookingData.complaint
    ) {
      const booking = {
        id: Date.now(),
        doctor: selectedDoctor,
        date: bookingData.date,
        time: bookingData.time,
        complaint: bookingData.complaint,
        paymentMethod: bookingData.paymentMethod,
        status: "pending",
        bookingDate: new Date().toLocaleDateString("id-ID"),
        totalPrice: selectedDoctor.consultationPrice,
      };

      setBookingHistory([booking, ...bookingHistory]);

      // Add notification to patient
      const patientNotif = {
        id: Date.now(),
        type: "success",
        message: `Booking berhasil dengan ${selectedDoctor.name}`,
        time: "Baru saja",
        read: false,
        bookingId: booking.id,
      };
      setNotifications([patientNotif, ...notifications]);

      // Simulate doctor notification
      if (currentRole === "patient") {
        console.log("Notifikasi dikirim ke dokter:", {
          message: `Booking baru dari pasien untuk ${booking.date} ${booking.time}`,
          bookingId: booking.id,
        });
      }

      setBookingData({
        date: "",
        time: "",
        complaint: "",
        paymentMethod: "credit_card",
      });
      setShowBookingModal(false);
      alert(
        `✅ Booking berhasil!\n\nDokter: ${
          selectedDoctor.name
        }\nTotal: Rp ${selectedDoctor.consultationPrice.toLocaleString(
          "id-ID"
        )}\n\nNotifikasi telah dikirim ke dokter!`
      );
    } else {
      alert("❌ Mohon lengkapi semua field!");
    }
  };

  const handlePayment = (bookingId) => {
    const updated = bookingHistory.map((b) =>
      b.id === bookingId ? { ...b, status: "confirmed" } : b
    );
    setBookingHistory(updated);

    const paymentNotif = {
      id: Date.now(),
      type: "success",
      message: "Pembayaran berhasil! Menunggu konfirmasi dokter",
      time: "Baru saja",
      read: false,
    };
    setNotifications([paymentNotif, ...notifications]);

    alert("✅ Pembayaran berhasil! Dokter akan mengkonfirmasi jadwal Anda.");
  };

  const handleCompleteConsultation = (bookingId) => {
    const updated = bookingHistory.map((b) =>
      b.id === bookingId ? { ...b, status: "completed" } : b
    );
    setBookingHistory(updated);

    const completeNotif = {
      id: Date.now(),
      type: "info",
      message: "Konsultasi selesai. Berikan feedback Anda!",
      time: "Baru saja",
      read: false,
      bookingId: bookingId,
    };
    setNotifications([completeNotif, ...notifications]);

    alert("✅ Konsultasi selesai! Jangan lupa berikan feedback.");
  };

  const handleSubmitFeedback = () => {
    if (feedbackData.bookingId && feedbackData.comment) {
      const updated = bookingHistory.map((b) =>
        b.id === feedbackData.bookingId
          ? {
              ...b,
              feedback: {
                rating: feedbackData.rating,
                comment: feedbackData.comment,
                date: new Date().toLocaleDateString("id-ID"),
              },
            }
          : b
      );
      setBookingHistory(updated);

      const feedbackNotif = {
        id: Date.now(),
        type: "success",
        message: "Terima kasih atas feedback Anda!",
        time: "Baru saja",
        read: false,
      };
      setNotifications([feedbackNotif, ...notifications]);

      setShowFeedbackModal(false);
      setFeedbackData({ rating: 5, comment: "", bookingId: null });
      alert("✅ Feedback berhasil dikirim!");
    } else {
      alert("❌ Mohon isi komentar feedback!");
    }
  };

  const getRecommendationScore = (doctor) => {
    let score = 0;
    score += (doctor.rating / 5) * 40;
    score += Math.min(doctor.reviewCount / 200, 1) * 20;
    const expYears = parseInt(doctor.experience);
    score += Math.min(expYears / 20, 1) * 15;
    if (doctor.verified) score += 10;
    score += (doctor.satisfactionRate / 100) * 15;
    return score;
  };

  const getLeaderboardData = () => {
    return [...doctors]
      .sort((a, b) => getRecommendationScore(b) - getRecommendationScore(a))
      .slice(0, 10)
      .map((doc, index) => ({
        ...doc,
        rank: index + 1,
        score: getRecommendationScore(doc).toFixed(1),
      }));
  };

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === "all" || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const specialtyStats = Object.keys(specialtyLabels)
    .map((key) => ({
      key,
      label: specialtyLabels[key],
      count: doctors.filter((d) => d.specialty === key).length,
    }))
    .filter((s) => s.count > 0);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-teal-600 to-cyan-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <ChartBarBig className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Doclytics
            </h1>
            <p className="text-gray-600 text-sm mt-2">Login ke akun Anda</p>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2 text-sm">
              Role
            </label>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              value={loginData.role}
              onChange={(e) =>
                setLoginData({ ...loginData, role: e.target.value })
              }
            >
              <option value="patient">👤 Pasien</option>
              <option value="doctor">👨‍⚕️ Dokter</option>
              <option value="admin">🔐 Admin</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2 text-sm">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              placeholder="contoh@email.com"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2 text-sm">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              placeholder="••••••••"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-3 rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all font-medium shadow-md mb-4"
          >
            Login
          </button>

          <div className="mt-6 p-4 bg-teal-50 rounded-lg">
            <p className="text-xs font-bold text-teal-800 mb-2">
              Demo Accounts:
            </p>
            <p className="text-xs text-teal-700">
              👤 Pasien: patient@test.com / patient123
            </p>
            <p className="text-xs text-teal-700">
              👨‍⚕️ Dokter: doctor@test.com / doctor123
            </p>
            <p className="text-xs text-teal-700">
              🔐 Admin: admin@test.com / admin123
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-2 rounded-xl">
                <ChartBarBig className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  Doclytics
                </h1>
                <p className="text-xs text-gray-600">
                  Hi, {currentUser?.name} (
                  {currentRole === "patient"
                    ? "👤 Pasien"
                    : currentRole === "doctor"
                    ? "👨‍⚕️ Dokter"
                    : "🔐 Admin"}
                  )
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative px-4 py-2 rounded-lg text-sm font-medium transition-all text-gray-700 hover:bg-gray-100"
              >
                🔔
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setCurrentPage("home")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === "home"
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                🏠 Home
              </button>
              <button
                onClick={() => setCurrentPage("leaderboard")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === "leaderboard"
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                🏆 Leaderboard
              </button>
              {currentRole === "patient" && (
                <button
                  onClick={() => setCurrentPage("bookings")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentPage === "bookings"
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  📅 Booking
                </button>
              )}
              {currentRole === "patient" && (
                <button
                  onClick={() => setCurrentPage("patient-insights")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentPage === "patient-insights"
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  📊 Insights
                </button>
              )}
              {currentRole === "admin" && (
                <button
                  onClick={() => setCurrentPage("analytics")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentPage === "analytics"
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  📊 Analytics
                </button>
              )}
              {currentRole === "doctor" && (
                <button
                  onClick={() => setCurrentPage("doctor-dashboard")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentPage === "doctor-dashboard"
                      ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  📊 Dashboard
                </button>
              )}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {showNotifications && (
        <div className="fixed top-20 right-4 w-96 bg-white rounded-2xl shadow-2xl z-50 max-h-96 overflow-y-auto">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-800"></h3>
            <button
              onClick={() => setShowNotifications(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                Tidak ada notifikasi
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 hover:bg-gray-50 cursor-pointer ${
                    !notif.read ? "bg-blue-50" : ""
                  }`}
                  onClick={() => markNotificationAsRead(notif.id)}
                >
                  <div className="flex gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        notif.type === "success"
                          ? "bg-green-500"
                          : notif.type === "warning"
                          ? "bg-yellow-500"
                          : "bg-blue-500"
                      }`}
                    ></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">{notif.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {currentPage === "analytics" && currentRole === "admin" && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              📊 Dashboard Analytics
            </h1>
            <p className="text-gray-600">Analisis data platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-6 text-white">
              <p className="text-sm opacity-90">Total Dokter</p>
              <p className="text-4xl font-bold">{doctors.length}</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
              <p className="text-sm opacity-90">Total Ulasan</p>
              <p className="text-4xl font-bold">
                {doctors.reduce((sum, d) => sum + d.reviewCount, 0)}
              </p>
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl p-6 text-white">
              <p className="text-sm opacity-90">Rata-rata Rating</p>
              <p className="text-4xl font-bold">
                {(
                  doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length
                ).toFixed(1)}
                ⭐
              </p>
            </div>
            <div className="bg-gradient-to-br from-teal-600 to-cyan-600 rounded-xl p-6 text-white">
              <p className="text-sm opacity-90">Dokter Verified</p>
              <p className="text-4xl font-bold">
                {doctors.filter((d) => d.verified).length}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Users className="w-6 h-6 text-teal-600" />
                Insights Pasien
              </h3>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Total Pasien Aktif
                  </p>
                  <p className="text-3xl font-bold text-blue-600">1,234</p>
                  <p className="text-xs text-gray-500 mt-1">
                    ↑ 12% dari bulan lalu
                  </p>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Rata-rata Kepuasan
                  </p>
                  <p className="text-3xl font-bold text-green-600">4.6 ⭐</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Berdasarkan 2,456 ulasan
                  </p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Spesialisasi Terpopuler
                  </p>
                  <p className="text-2xl font-bold text-purple-600">
                    Pediatrics
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    456 konsultasi bulan ini
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Stethoscope className="w-6 h-6 text-emerald-600" />
                Insights Dokter
              </h3>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Total Revenue Bulan Ini
                  </p>
                  <p className="text-3xl font-bold text-teal-600">Rp 245M</p>
                  <p className="text-xs text-gray-500 mt-1">
                    ↑ 18% dari bulan lalu
                  </p>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Konsultasi Pending
                  </p>
                  <p className="text-3xl font-bold text-orange-600">127</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Perlu konfirmasi segera
                  </p>
                </div>
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    Dokter Paling Aktif
                  </p>
                  <p className="text-2xl font-bold text-indigo-600">
                    Dr. Ahmad Wijaya
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    89 konsultasi bulan ini
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Top 5 Dokter Terbaik
              </h3>
              <div className="space-y-3">
                {getLeaderboardData()
                  .slice(0, 5)
                  .map((doctor, index) => (
                    <div
                      key={doctor.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          index === 0
                            ? "bg-amber-400 text-white"
                            : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        #{index + 1}
                      </div>
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <p className="font-bold text-sm">{doctor.name}</p>
                        <p className="text-xs text-gray-600">
                          {specialtyLabels[doctor.specialty]}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-teal-600">
                          {doctor.score}
                        </p>
                        <p className="text-xs text-gray-500">score</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Distribusi Spesialisasi
              </h3>
              <div className="space-y-3">
                {specialtyStats.slice(0, 8).map((spec) => (
                  <div key={spec.key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{spec.label}</span>
                      <span className="font-semibold">{spec.count} dokter</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-teal-500 to-cyan-600 h-2 rounded-full"
                        style={{
                          width: `${(spec.count / doctors.length) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === "doctor-dashboard" && currentRole === "doctor" && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              📊 Dashboard Dokter
            </h1>
            <p className="text-gray-600">Kelola praktik dan pasien Anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <Users className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Total Pasien</p>
              <p className="text-4xl font-bold">156</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white">
              <Clock className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Booking Pending</p>
              <p className="text-4xl font-bold">8</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white">
              <Star className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Rating Rata-rata</p>
              <p className="text-4xl font-bold">4.8 ⭐</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-6 text-white">
              <TrendingUp className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Revenue Bulan Ini</p>
              <p className="text-2xl font-bold">Rp 45.2M</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6 text-orange-600" />
                Booking Menunggu Konfirmasi
              </h3>
              <div className="space-y-3">
                {[
                  {
                    id: 1,
                    patient: "John Doe",
                    date: "01 Nov 2025",
                    time: "10:00",
                    complaint: "Sakit kepala",
                  },
                  {
                    id: 2,
                    patient: "Jane Smith",
                    date: "01 Nov 2025",
                    time: "14:00",
                    complaint: "Demam",
                  },
                  {
                    id: 3,
                    patient: "Bob Wilson",
                    date: "02 Nov 2025",
                    time: "09:00",
                    complaint: "Cek rutin",
                  },
                ].map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-orange-50 p-4 rounded-lg border border-orange-200"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-800">
                          {booking.patient}
                        </p>
                        <p className="text-sm text-gray-600">
                          {booking.date} • {booking.time}
                        </p>
                      </div>
                      <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-bold">
                        Pending
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Keluhan: {booking.complaint}
                    </p>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700">
                        ✅ Terima
                      </button>
                      <button className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-700">
                        ❌ Tolak
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-purple-600" />
                Review Terbaru
              </h3>
              <div className="space-y-3">
                {[
                  {
                    id: 1,
                    patient: "Alice Johnson",
                    rating: 5,
                    comment: "Dokter sangat profesional dan ramah!",
                    date: "30 Okt 2025",
                  },
                  {
                    id: 2,
                    patient: "Mark Davis",
                    rating: 4,
                    comment: "Pelayanan bagus, sangat membantu",
                    date: "29 Okt 2025",
                  },
                  {
                    id: 3,
                    patient: "Sarah Brown",
                    rating: 5,
                    comment: "Sangat puas dengan konsultasinya",
                    date: "28 Okt 2025",
                  },
                ].map((review) => (
                  <div
                    key={review.id}
                    className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-bold text-gray-800">
                        {review.patient}
                      </p>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {review.comment}
                    </p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-teal-600" />
              Statistik Performa
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">
                  Konsultasi Minggu Ini
                </p>
                <p className="text-3xl font-bold text-teal-600">24</p>
                <p className="text-xs text-gray-500 mt-1">
                  ↑ 8% dari minggu lalu
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Pasien Baru</p>
                <p className="text-3xl font-bold text-blue-600">12</p>
                <p className="text-xs text-gray-500 mt-1">Bulan ini</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Tingkat Kepuasan</p>
                <p className="text-3xl font-bold text-green-600">96%</p>
                <p className="text-xs text-gray-500 mt-1">Dari 145 feedback</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === "patient-insights" && currentRole === "patient" && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              📊 Insights Anda
            </h1>
            <p className="text-gray-600">Ringkasan aktivitas kesehatan Anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <Activity className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Total Konsultasi</p>
              <p className="text-4xl font-bold">{bookingHistory.length}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white">
              <CheckCircle className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Selesai</p>
              <p className="text-4xl font-bold">
                {bookingHistory.filter((b) => b.status === "completed").length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl p-6 text-white">
              <Star className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Feedback Diberikan</p>
              <p className="text-4xl font-bold">
                {bookingHistory.filter((b) => b.feedback).length}
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl p-6 text-white">
              <TrendingUp className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-sm opacity-90">Total Pengeluaran</p>
              <p className="text-2xl font-bold">
                Rp{" "}
                {(
                  bookingHistory
                    .filter((b) => b.status === "completed")
                    .reduce((sum, b) => sum + b.totalPrice, 0) / 1000000
                ).toFixed(1)}
                M
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Stethoscope className="w-6 h-6 text-teal-600" />
                Dokter yang Sering Dikunjungi
              </h3>
              <div className="space-y-3">
                {bookingHistory.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Belum ada data
                  </p>
                ) : (
                  bookingHistory.slice(0, 5).map((booking, index) => (
                    <div
                      key={booking.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <img
                        src={booking.doctor.image}
                        alt={booking.doctor.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div className="flex-1">
                        <p className="font-bold text-sm">
                          {booking.doctor.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          {specialtyLabels[booking.doctor.specialty]}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{booking.date}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-purple-600" />
                Riwayat Feedback
              </h3>
              <div className="space-y-3">
                {bookingHistory.filter((b) => b.feedback).length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Belum ada feedback
                  </p>
                ) : (
                  bookingHistory
                    .filter((b) => b.feedback)
                    .slice(0, 5)
                    .map((booking) => (
                      <div
                        key={booking.id}
                        className="bg-purple-50 p-4 rounded-lg border border-purple-200"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-bold text-sm">
                            {booking.doctor.name}
                          </p>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3.5 h-3.5 ${
                                  star <= booking.feedback.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mb-2">
                          {booking.feedback.comment}
                        </p>
                        <p className="text-xs text-gray-500">
                          {booking.feedback.date}
                        </p>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-teal-600" />
              Statistik Kesehatan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">
                  Rata-rata Rating yang Diberikan
                </p>
                <p className="text-3xl font-bold text-teal-600">
                  {bookingHistory.filter((b) => b.feedback).length > 0
                    ? (
                        bookingHistory
                          .filter((b) => b.feedback)
                          .reduce((sum, b) => sum + b.feedback.rating, 0) /
                        bookingHistory.filter((b) => b.feedback).length
                      ).toFixed(1)
                    : "0"}
                  ⭐
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Dari {bookingHistory.filter((b) => b.feedback).length}{" "}
                  feedback
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">
                  Spesialisasi Favorit
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {bookingHistory.length > 0
                    ? specialtyLabels[bookingHistory[0].doctor.specialty]
                    : "-"}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Paling sering dikunjungi
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">
                  Konsultasi Bulan Ini
                </p>
                <p className="text-3xl font-bold text-green-600">
                  {bookingHistory.length}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Jaga kesehatan Anda!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentPage === "leaderboard" && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
              <div className="bg-gradient-to-r from-amber-400 to-yellow-500 p-3 rounded-xl">
                <Award className="w-8 h-8 text-white" />
              </div>
              Leaderboard Dokter Terbaik
            </h1>
            <p className="text-gray-600">Top 10 dokter berdasarkan AI Score</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="space-y-4">
              {getLeaderboardData().map((doctor, index) => (
                <div
                  key={doctor.id}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
                    index === 0
                      ? "bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-300"
                      : index === 1
                      ? "bg-gradient-to-r from-gray-50 to-slate-50 border-2 border-gray-300"
                      : index === 2
                      ? "bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-orange-300"
                      : "bg-gray-50 hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                      index === 0
                        ? "bg-gradient-to-br from-amber-400 to-yellow-500 text-white"
                        : index === 1
                        ? "bg-gradient-to-br from-gray-400 to-slate-500 text-white"
                        : index === 2
                        ? "bg-gradient-to-br from-orange-400 to-amber-500 text-white"
                        : "bg-white text-gray-700 border-2 border-gray-300"
                    }`}
                  >
                    {index < 3
                      ? index === 0
                        ? "🥇"
                        : index === 1
                        ? "🥈"
                        : "🥉"
                      : `#${doctor.rank}`}
                  </div>

                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover"
                  />

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg text-gray-800">
                        {doctor.name}
                      </h3>
                      {doctor.verified && (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      )}
                      {index === 0 && (
                        <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                          BEST
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">
                      {specialtyLabels[doctor.specialty]} • {doctor.hospital}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {doctor.rating} ({doctor.reviewCount})
                      </span>
                      <span>•</span>
                      <span>{doctor.experience}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm text-gray-600 mb-1">AI Score</div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                      {doctor.score}
                    </div>
                    <div className="text-xs text-gray-500">/ 100</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentPage === "bookings" && currentRole === "patient" && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              📅 Riwayat Booking
            </h1>
            <p className="text-gray-600">Kelola jadwal konsultasi Anda</p>
          </div>

          {bookingHistory.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <Users className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Belum Ada Booking
              </h3>
              <p className="text-gray-600 mb-6">
                Mulai cari dokter dan buat jadwal konsultasi!
              </p>
              <button
                onClick={() => setCurrentPage("home")}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-3 rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all font-medium"
              >
                Cari Dokter
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookingHistory.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <div className="flex gap-6">
                    <img
                      src={booking.doctor.image}
                      alt={booking.doctor.name}
                      className="w-24 h-24 rounded-full border-4 border-teal-100"
                    />

                    <div className="flex-1">
                      <div className="flex justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">
                            {booking.doctor.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {specialtyLabels[booking.doctor.specialty]}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold h-fit ${
                            booking.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : booking.status === "confirmed"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {booking.status === "pending"
                            ? "⏳ Pending"
                            : booking.status === "confirmed"
                            ? "✅ Confirmed"
                            : "🎉 Completed"}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-sm">
                          <p className="font-semibold text-gray-700">
                            Tanggal & Waktu
                          </p>
                          <p className="text-gray-600">
                            {booking.date} • {booking.time}
                          </p>
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold text-gray-700">Keluhan</p>
                          <p className="text-gray-600">{booking.complaint}</p>
                        </div>
                        <div className="text-sm">
                          <p className="font-semibold text-gray-700">
                            Total Biaya
                          </p>
                          <p className="text-teal-600 font-bold">
                            Rp {booking.totalPrice.toLocaleString("id-ID")}
                          </p>
                        </div>
                      </div>

                      {booking.status === "pending" && (
                        <button
                          onClick={() => handlePayment(booking.id)}
                          className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-4 py-2 rounded-lg hover:from-teal-700 hover:to-cyan-700"
                        >
                          💳 Bayar Sekarang
                        </button>
                      )}

                      {booking.status === "confirmed" && (
                        <button
                          onClick={() => handleCompleteConsultation(booking.id)}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-emerald-700"
                        >
                          ✅ Selesaikan Konsultasi
                        </button>
                      )}

                      {booking.status === "completed" && !booking.feedback && (
                        <button
                          onClick={() => {
                            setFeedbackData({
                              ...feedbackData,
                              bookingId: booking.id,
                            });
                            setShowFeedbackModal(true);
                          }}
                          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700"
                        >
                          ⭐ Berikan Feedback
                        </button>
                      )}

                      {booking.feedback && (
                        <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                          <p className="text-sm font-semibold text-green-800 mb-1">
                            ✅ Feedback sudah diberikan
                          </p>
                          <div className="flex items-center gap-1 mb-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= booking.feedback.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-xs text-gray-600">
                            {booking.feedback.comment}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showFeedbackModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              ⭐ Berikan Feedback
            </h3>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2 text-sm">
                Rating
              </label>
              <div className="flex gap-2 justify-center mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() =>
                      setFeedbackData({ ...feedbackData, rating: star })
                    }
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-10 h-10 cursor-pointer transition-all ${
                        star <= feedbackData.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300 hover:text-yellow-200"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-gray-600">
                {feedbackData.rating === 5
                  ? "Luar biasa! 🎉"
                  : feedbackData.rating === 4
                  ? "Sangat Bagus! 👍"
                  : feedbackData.rating === 3
                  ? "Cukup Baik 😊"
                  : feedbackData.rating === 2
                  ? "Bisa Lebih Baik 😐"
                  : "Perlu Perbaikan 😔"}
              </p>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2 text-sm">
                Komentar
              </label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                rows={4}
                placeholder="Bagikan pengalaman Anda..."
                value={feedbackData.comment}
                onChange={(e) =>
                  setFeedbackData({ ...feedbackData, comment: e.target.value })
                }
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSubmitFeedback}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-medium"
              >
                Kirim Feedback
              </button>
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  setFeedbackData({ rating: 5, comment: "", bookingId: null });
                }}
                className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-all font-medium"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {currentPage === "home" && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-teal-600" />
              Pilih Spesialisasi
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedSpecialty("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedSpecialty === "all"
                    ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-teal-400"
                }`}
              >
                Semua ({doctors.length})
              </button>
              {specialtyStats.map((spec) => {
                const SpecIcon = specialtyIcons[spec.key];
                return (
                  <button
                    key={spec.key}
                    onClick={() => setSelectedSpecialty(spec.key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                      selectedSpecialty === spec.key
                        ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md"
                        : "bg-white text-gray-700 border border-gray-300 hover:border-teal-400"
                    }`}
                  >
                    <SpecIcon className="w-4 h-4" />
                    {spec.label} ({spec.count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari nama dokter..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="mt-4 text-sm text-gray-600">
              Menampilkan{" "}
              <span className="font-semibold text-gray-800">
                {filteredDoctors.length}
              </span>{" "}
              dokter
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredDoctors.map((doctor) => {
              const SpecialtyIcon =
                specialtyIcons[doctor.specialty] || Stethoscope;

              return (
                <div
                  key={doctor.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-4 text-white relative">
                    {doctor.verified && (
                      <div className="absolute top-2 left-2 bg-emerald-500 rounded-full p-1">
                        <CheckCircle className="w-3 h-3" />
                      </div>
                    )}
                    <div className="flex flex-col items-center mt-2">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-16 h-16 rounded-full border-4 border-white shadow-lg object-cover mb-2"
                      />
                      <h3 className="font-bold text-sm text-center">
                        {doctor.name}
                      </h3>
                      <p className="text-xs text-teal-100 mt-1 px-2 py-0.5 bg-white/20 rounded-full">
                        {specialtyLabels[doctor.specialty]}
                      </p>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-center gap-1 mb-2">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= Math.round(doctor.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-bold text-sm text-gray-800 ml-1">
                        {doctor.rating}
                      </span>
                    </div>

                    <div className="text-center text-xs text-gray-600 mb-3">
                      <span className="bg-gray-100 px-2 py-1 rounded-full">
                        {doctor.reviewCount} ulasan
                      </span>
                    </div>

                    <div className="space-y-1.5 mb-3 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-teal-500" />
                        <span className="truncate">{doctor.hospital}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Clock className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{doctor.responseTime}</span>
                      </div>
                    </div>

                    <div className="text-center mb-3">
                      <p className="text-xs text-gray-500">Biaya Konsultasi</p>
                      <p className="text-sm font-bold text-teal-600">
                        Rp {doctor.consultationPrice.toLocaleString("id-ID")}
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedDoctor(doctor)}
                      className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-2 rounded-lg hover:from-teal-700 hover:to-cyan-700 transition-all font-medium text-xs"
                    >
                      Detail
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {selectedDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-teal-500 to-cyan-600 p-6 text-white">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    className="w-20 h-20 rounded-full border-4 border-white"
                  />
                  <div>
                    <h2 className="text-2xl font-bold mb-1">
                      {selectedDoctor.name}
                    </h2>
                    <p className="text-teal-100">
                      {specialtyLabels[selectedDoctor.specialty]}
                    </p>
                    <p className="text-sm mt-2">
                      ⭐ {selectedDoctor.rating} ({selectedDoctor.reviewCount}{" "}
                      ulasan)
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedDoctor(null);
                    setShowBookingModal(false);
                  }}
                  className="text-white text-3xl hover:text-gray-200"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-teal-50 p-4 rounded-lg text-center">
                  <Users className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-teal-600">
                    {selectedDoctor.totalConsultations}
                  </p>
                  <p className="text-xs text-gray-600">Total Konsultasi</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-lg text-center">
                  <TrendingUp className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-emerald-600">
                    {selectedDoctor.satisfactionRate}%
                  </p>
                  <p className="text-xs text-gray-600">Kepuasan</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h3 className="font-bold text-gray-800 mb-3">Informasi</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Rumah Sakit:</strong> {selectedDoctor.hospital}
                  </p>
                  <p>
                    <strong>Lokasi:</strong> {selectedDoctor.location}
                  </p>
                  <p>
                    <strong>Pengalaman:</strong> {selectedDoctor.experience}
                  </p>
                  <p>
                    <strong>Response Time:</strong>{" "}
                    {selectedDoctor.responseTime}
                  </p>
                  <p>
                    <strong>Biaya:</strong> Rp{" "}
                    {selectedDoctor.consultationPrice.toLocaleString("id-ID")}
                  </p>
                </div>
              </div>

              {currentRole === "patient" && !showBookingModal && (
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all font-medium mb-4"
                >
                  📅 Booking Konsultasi
                </button>
              )}

              {showBookingModal && currentRole === "patient" && (
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl mb-4 border border-emerald-100">
                  <h4 className="text-lg font-bold text-gray-800 mb-4">
                    Booking Konsultasi
                  </h4>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2 text-sm">
                      Tanggal
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      value={bookingData.date}
                      onChange={(e) =>
                        setBookingData({ ...bookingData, date: e.target.value })
                      }
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2 text-sm">
                      Waktu
                    </label>
                    <select
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      value={bookingData.time}
                      onChange={(e) =>
                        setBookingData({ ...bookingData, time: e.target.value })
                      }
                    >
                      <option value="">Pilih Waktu</option>
                      <option value="08:00">08:00</option>
                      <option value="09:00">09:00</option>
                      <option value="10:00">10:00</option>
                      <option value="11:00">11:00</option>
                      <option value="13:00">13:00</option>
                      <option value="14:00">14:00</option>
                      <option value="15:00">15:00</option>
                      <option value="16:00">16:00</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2 text-sm">
                      Keluhan
                    </label>
                    <textarea
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                      rows={3}
                      value={bookingData.complaint}
                      onChange={(e) =>
                        setBookingData({
                          ...bookingData,
                          complaint: e.target.value,
                        })
                      }
                      placeholder="Jelaskan keluhan Anda..."
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2 text-sm">
                      Metode Pembayaran
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {
                          value: "credit_card",
                          icon: "💳",
                          label: "Kartu Kredit",
                        },
                        {
                          value: "bank_transfer",
                          icon: "🏦",
                          label: "Transfer Bank",
                        },
                        { value: "e_wallet", icon: "📱", label: "E-Wallet" },
                        { value: "cash", icon: "💵", label: "Tunai" },
                      ].map((method) => (
                        <button
                          key={method.value}
                          type="button"
                          onClick={() =>
                            setBookingData({
                              ...bookingData,
                              paymentMethod: method.value,
                            })
                          }
                          className={`p-3 rounded-lg border-2 transition-all text-sm ${
                            bookingData.paymentMethod === method.value
                              ? "border-teal-500 bg-teal-50"
                              : "border-gray-300 hover:border-teal-300"
                          }`}
                        >
                          <div className="text-2xl mb-1">{method.icon}</div>
                          <div className="font-medium">{method.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleBooking}
                      className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all font-medium"
                    >
                      Konfirmasi Booking
                    </button>
                    <button
                      onClick={() => setShowBookingModal(false)}
                      className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-all font-medium"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorRecommendationSystem;

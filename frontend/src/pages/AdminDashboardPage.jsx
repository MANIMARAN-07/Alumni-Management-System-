import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { 
  Calendar, 
  Users, 
  UserPlus, 
  Briefcase, 
  MessageSquare, 
  FileText, 
  ShieldAlert,
  Settings,
  LogOut,
  BarChart,
  Plus
} from "lucide-react";

const AdminDashboardPage = () => {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    users: 0,
    events: 0,
    jobs: 0,
    messages: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is admin, if not redirect
    if (!authUser || authUser.role !== "admin") {
      navigate("/login");
      return;
    }

    // Fetch dashboard stats
    // In a real app, you would fetch these from your API
    setLoading(true);
    setTimeout(() => {
      setStats({
        users: 752,
        events: 8,
        jobs: 24,
        messages: 132
      });
      setLoading(false);
    }, 1000);
  }, [authUser, navigate]);

  // Admin navigation items
  const navItems = [
    { 
      name: "Dashboard", 
      icon: <BarChart className="w-5 h-5" />, 
      path: "/admin/dashboard",
      active: true
    },
    { 
      name: "Users", 
      icon: <Users className="w-5 h-5" />, 
      path: "/admin/users",
      active: false
    },
    { 
      name: "Events", 
      icon: <Calendar className="w-5 h-5" />, 
      path: "/admin/events",
      active: false
    },
    { 
      name: "Jobs", 
      icon: <Briefcase className="w-5 h-5" />, 
      path: "/admin/jobs",
      active: false
    },
    { 
      name: "Messages", 
      icon: <MessageSquare className="w-5 h-5" />, 
      path: "/admin/messages",
      active: false
    },
    { 
      name: "Reports", 
      icon: <FileText className="w-5 h-5" />, 
      path: "/admin/reports",
      active: false
    },
    { 
      name: "Settings", 
      icon: <Settings className="w-5 h-5" />, 
      path: "/admin/settings",
      active: false
    }
  ];

  // Recent users for the dashboard
  const recentUsers = [
    {
      id: "user1",
      name: "Rahul Sharma",
      email: "rahul.s@example.com",
      type: "alumni",
      program: "Computer Science",
      registeredAt: "2025-05-01T12:30:00"
    },
    {
      id: "user2",
      name: "Priya Patel",
      email: "priya.p@example.com",
      type: "student",
      program: "Electrical Engineering",
      registeredAt: "2025-05-02T09:15:00"
    },
    {
      id: "user3",
      name: "Aditya Kumar",
      email: "aditya.k@example.com",
      type: "alumni",
      program: "Information Technology",
      registeredAt: "2025-05-03T14:45:00"
    }
  ];

  // Recent events for the dashboard
  const recentEvents = [
    {
      id: "event1",
      title: "Annual Alumni Meetup 2025",
      date: "2025-05-15",
      attendees: 123
    },
    {
      id: "event2",
      title: "Industry Expert Talk: AI Revolution",
      date: "2025-05-20",
      attendees: 87
    },
    {
      id: "event3",
      title: "Technical Workshop: Full Stack Development",
      date: "2025-05-25",
      attendees: 45
    }
  ];

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Time ago formatter
  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    let interval = Math.floor(seconds / 86400);
    if (interval >= 1) {
      return interval === 1 ? "1 day ago" : `${interval} days ago`;
    }
    
    interval = Math.floor(seconds / 3600);
    if (interval >= 1) {
      return interval === 1 ? "1 hour ago" : `${interval} hours ago`;
    }
    
    interval = Math.floor(seconds / 60);
    if (interval >= 1) {
      return interval === 1 ? "1 minute ago" : `${interval} minutes ago`;
    }
    
    return "Just now";
  };

  return (
    <div className="flex h-screen bg-base-200">
      {/* Sidebar */}
      <div className="w-64 bg-base-100 border-r border-base-300 hidden md:block">
        <div className="p-4 border-b border-base-300">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-error/10 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-error" />
            </div>
            <div>
              <h1 className="font-bold">Admin Portal</h1>
              <p className="text-xs text-base-content/60">NGP Alumni Network</p>
            </div>
          </div>
        </div>

        <div className="py-4">
          <div className="px-4 mb-2">
            <p className="text-xs font-semibold text-base-content/60 uppercase tracking-wider">
              Management
            </p>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center px-4 py-3 text-sm ${
                  item.active
                    ? "bg-primary/10 text-primary border-r-2 border-primary"
                    : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="px-4 mt-6">
            <button
              onClick={logout}
              className="flex items-center px-4 py-3 text-sm text-error hover:bg-error/10 rounded-lg w-full"
            >
              <LogOut className="w-5 h-5 mr-3" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navbar */}
        <header className="bg-base-100 border-b border-base-300 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-base-content/60">
                Welcome, {authUser?.fullName || "Admin"}
              </span>
              <div className="avatar placeholder">
                <div className="bg-neutral text-neutral-content rounded-full w-10">
                  <span className="text-lg">
                    {authUser?.fullName?.charAt(0) || "A"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <div className="loading loading-spinner loading-lg"></div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base-content/60 text-sm">Total Users</p>
                      <h3 className="text-3xl font-bold mt-2">{stats.users}</h3>
                    </div>
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div className="mt-4 text-xs">
                    <Link to="/admin/users" className="link link-primary">
                      View all users
                    </Link>
                  </div>
                </div>

                <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base-content/60 text-sm">Events</p>
                      <h3 className="text-3xl font-bold mt-2">{stats.events}</h3>
                    </div>
                    <div className="bg-secondary/10 p-3 rounded-full">
                      <Calendar className="w-6 h-6 text-secondary" />
                    </div>
                  </div>
                  <div className="mt-4 text-xs">
                    <Link to="/admin/events" className="link link-secondary">
                      Manage events
                    </Link>
                  </div>
                </div>

                <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base-content/60 text-sm">Job Postings</p>
                      <h3 className="text-3xl font-bold mt-2">{stats.jobs}</h3>
                    </div>
                    <div className="bg-accent/10 p-3 rounded-full">
                      <Briefcase className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <div className="mt-4 text-xs">
                    <Link to="/admin/jobs" className="link link-accent">
                      Manage job postings
                    </Link>
                  </div>
                </div>

                <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-base-content/60 text-sm">Messages</p>
                      <h3 className="text-3xl font-bold mt-2">{stats.messages}</h3>
                    </div>
                    <div className="bg-info/10 p-3 rounded-full">
                      <MessageSquare className="w-6 h-6 text-info" />
                    </div>
                  </div>
                  <div className="mt-4 text-xs">
                    <Link to="/admin/messages" className="link link-info">
                      View messages
                    </Link>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/admin/events/new"
                    className="btn btn-primary btn-sm gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Add Event
                  </Link>
                  <Link
                    to="/admin/jobs/new"
                    className="btn btn-accent btn-sm gap-2"
                  >
                    <Briefcase className="w-4 h-4" />
                    Post Job
                  </Link>
                  <Link
                    to="/admin/users/new"
                    className="btn btn-secondary btn-sm gap-2"
                  >
                    <UserPlus className="w-4 h-4" />
                    Add User
                  </Link>
                  <Link
                    to="/admin/announcements/new"
                    className="btn btn-info btn-sm gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send Announcement
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Users */}
                <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Recent Users</h2>
                    <Link to="/admin/users" className="text-sm link link-primary">
                      View all
                    </Link>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="table table-sm">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Type</th>
                          <th>Program</th>
                          <th>Registered</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentUsers.map((user) => (
                          <tr key={user.id}>
                            <td>
                              <div className="flex items-center gap-2">
                                <div className="avatar placeholder">
                                  <div className="bg-neutral-focus text-neutral-content rounded-full w-8">
                                    <span>{user.name.charAt(0)}</span>
                                  </div>
                                </div>
                                <div>
                                  <div className="font-bold">{user.name}</div>
                                  <div className="text-sm opacity-50">{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className={`badge ${
                                user.type === "alumni" ? "badge-primary" : "badge-secondary"
                              } badge-sm`}>
                                {user.type}
                              </span>
                            </td>
                            <td>{user.program}</td>
                            <td>{timeAgo(user.registeredAt)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Recent Events */}
                <div className="bg-base-100 p-6 rounded-lg shadow-sm border border-base-300">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Upcoming Events</h2>
                    <Link to="/admin/events" className="text-sm link link-primary">
                      View all
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {recentEvents.map((event) => (
                      <div 
                        key={event.id}
                        className="flex items-center justify-between p-3 bg-base-200 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <Calendar className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium">{event.title}</h3>
                            <p className="text-xs text-base-content/60">
                              {formatDate(event.date)} • {event.attendees} attending
                            </p>
                          </div>
                        </div>
                        <Link 
                          to={`/admin/events/${event.id}`}
                          className="btn btn-ghost btn-xs"
                        >
                          Edit
                        </Link>
                      </div>
                    ))}
                    
                    <div className="flex justify-center mt-4">
                      <Link
                        to="/admin/events/new"
                        className="btn btn-outline btn-primary btn-sm gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add New Event
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
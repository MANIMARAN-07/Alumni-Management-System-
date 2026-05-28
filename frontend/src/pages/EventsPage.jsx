import { useState, useEffect } from "react";
import { Calendar, MapPin, Clock, Users, Search, Filter, ChevronLeft, ArrowRight } from "lucide-react";

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeTab, setActiveTab] = useState("upcoming");

  // Mock events data
  const mockEvents = [
    {
      id: 1,
      title: "Annual Alumni Meetup 2025",
      description: "Join us for our biggest annual gathering where alumni from all batches connect, network, and share experiences. This event provides a unique opportunity to reconnect with old friends, make new connections, and share career insights. Various activities are planned throughout the day, including panel discussions, networking sessions, and a gala dinner.",
      date: "2025-05-15",
      time: "18:00",
      location: "NGP Campus Auditorium, Coimbatore",
      type: "networking",
      image: "/download.jpg",
      content: "### What to Expect\n\n- **Keynote Speech**: From our distinguished alumni who is now the CEO of a Fortune 500 company\n- **Panel Discussion**: Career pathways and opportunities in various industries\n- **Networking Session**: Connect with alumni from different batches and industries\n- **Gala Dinner**: Enjoy a sumptuous dinner while catching up with old friends\n\n### Schedule\n\n- 18:00 - 18:30: Registration and Welcome Drinks\n- 18:30 - 19:00: Keynote Speech\n- 19:00 - 20:00: Panel Discussion\n- 20:00 - 21:30: Networking Session\n- 21:30 - 23:00: Gala Dinner",
      attendees: 123
    },
    {
      id: 2,
      title: "Industry Expert Talk: AI Revolution",
      description: "Learn about the latest trends in AI from industry experts. This session will cover machine learning advancements and career opportunities in the rapidly evolving field of artificial intelligence.",
      date: "2025-05-20",
      time: "14:00",
      location: "Online (Zoom)",
      type: "talk",
      image: "/download.jpg",
      content: "### About the Speaker\n\nDr. Jane Smith is the Head of AI Research at TechCorp and has over 15 years of experience in machine learning and artificial intelligence. She has published numerous papers in top-tier conferences and journals and holds several patents in AI technologies.\n\n### Talk Outline\n\n- Current state of AI and machine learning\n- Recent breakthroughs in natural language processing and computer vision\n- Ethical considerations in AI development\n- Career opportunities in AI and required skill sets\n\n### How to Prepare\n\n- Basic understanding of machine learning concepts is helpful but not required\n- Bring your questions about AI careers and technology trends\n- A notebook for taking notes is recommended",
      attendees: 87
    },
    {
      id: 3,
      title: "Career Fair 2025",
      description: "Connect with over 30 top companies looking to hire NGP graduates. Bring your resume and be prepared for on-spot interviews with potential employers from various industries.",
      date: "2025-06-01",
      time: "10:00",
      location: "NGP Campus Main Hall",
      type: "career",
      image: "/download.jpg",
      content: "### Participating Companies\n\n- Microsoft\n- Google\n- Amazon\n- IBM\n- Infosys\n- TCS\n- Wipro\n- HCL\n- And many more...\n\n### What to Bring\n\n- Multiple copies of your updated resume\n- Portfolio of your work (if applicable)\n- Business cards (if you have them)\n- Professional attire\n\n### Tips for Success\n\n- Research the companies beforehand\n- Prepare a short elevator pitch about yourself\n- Prepare questions to ask recruiters\n- Follow up with recruiters after the fair",
      attendees: 210
    },
    {
      id: 4,
      title: "Technical Workshop: Full Stack Development",
      description: "Hands-on workshop on modern full stack development practices. Learn about React, Node.js, and how to build scalable applications that meet industry standards.",
      date: "2025-04-25",
      time: "09:30",
      location: "IT Block, Room 203",
      type: "talk",
      image: "/download.jpg",
      content: "### Workshop Agenda\n\n- Introduction to Full Stack Development\n- Setting up a React application\n- Building RESTful APIs with Node.js\n- Connecting frontend and backend\n- Deploying your application\n\n### Prerequisites\n\n- Basic knowledge of HTML, CSS, and JavaScript\n- Your own laptop with Node.js installed\n- Code editor (VS Code recommended)\n\n### What You'll Learn\n\n- Modern JavaScript frameworks and libraries\n- Backend development with Node.js and Express\n- Database integration\n- Authentication and authorization\n- Deployment strategies",
      attendees: 45
    },
    {
      id: 5,
      title: "Alumni Sports Tournament",
      description: "Annual sports competition between alumni and current students. Events include cricket, football, basketball, and athletics competitions throughout the day.",
      date: "2025-04-15",
      time: "08:00",
      location: "NGP Sports Complex",
      type: "social",
      image: "/download.jpg",
      content: "### Sports Categories\n\n- Cricket\n- Football\n- Basketball\n- Volleyball\n- Athletics\n- Table Tennis\n\n### Schedule\n\n- 08:00 - 08:30: Registration and Opening Ceremony\n- 08:30 - 12:00: Preliminary Rounds\n- 12:00 - 13:00: Lunch Break\n- 13:00 - 16:00: Semi-finals\n- 16:00 - 18:00: Finals\n- 18:00 - 19:00: Prize Distribution\n\n### What to Bring\n\n- Sports attire\n- Water bottle\n- Sports shoes\n- Team spirit!",
      attendees: 156
    }
  ];

  useEffect(() => {
    // In a real app, you would fetch events from your API
    // For now, we'll use the mock data
    setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 800); // Simulate loading delay
  }, []);

  const today = new Date();
  
  // Filter events based on search term, filter type, and upcoming/past
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === "all" || event.type === filter;
    
    const eventDate = new Date(event.date);
    const isPast = eventDate < today;
    const matchesTab = (activeTab === "upcoming" && !isPast) || (activeTab === "past" && isPast);
    
    return matchesSearch && matchesFilter && matchesTab;
  });

  // Format date to readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const openEventDetail = (event) => {
    setSelectedEvent(event);
    window.scrollTo(0, 0);
  };

  const closeEventDetail = () => {
    setSelectedEvent(null);
  };

  // Convert markdown headings and lists to HTML
  const formatContent = (content) => {
    if (!content) return "";
    
    let formatted = content
      // Convert headings
      .replace(/### (.*)/g, '<h3 class="text-xl font-bold mt-6 mb-3">$1</h3>')
      // Convert bold text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Convert lists
      .replace(/- (.*)/g, '<li class="ml-5 list-disc">$1</li>')
      // Convert newlines to paragraphs
      .replace(/\n\n/g, '</p><p class="my-3">');
    
    return '<p class="my-3">' + formatted + '</p>';
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {selectedEvent ? (
        // Event Detail View
        <div className="container mx-auto px-4 py-8">
          <button 
            onClick={closeEventDetail}
            className="flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium"
          >
            <ChevronLeft className="size-5 mr-1" /> Back to Events
          </button>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img 
              src={selectedEvent.image} 
              alt={selectedEvent.title} 
              className="w-full h-64 object-cover"
            />
            
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h1 className="text-3xl font-bold text-gray-900">{selectedEvent.title}</h1>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {selectedEvent.type}
                </span>
              </div>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-600">
                <div className="flex items-center">
                  <Calendar className="size-5 mr-2 text-blue-600" />
                  <span>{formatDate(selectedEvent.date)}</span>
                </div>
                
                <div className="flex items-center">
                  <Clock className="size-5 mr-2 text-blue-600" />
                  <span>{selectedEvent.time}</span>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="size-5 mr-2 text-blue-600" />
                  <span>{selectedEvent.location}</span>
                </div>
              </div>
              
              <div className="mt-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">About This Event</h2>
                <p className="text-gray-700 leading-relaxed">{selectedEvent.description}</p>
              </div>
              
              <div className="mt-8">
                <div 
                  className="prose max-w-none" 
                  dangerouslySetInnerHTML={{ __html: formatContent(selectedEvent.content) }}
                />
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center text-gray-600">
                  <Users className="size-5 mr-2 text-blue-600" />
                  <span>{selectedEvent.attendees} people attending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Events List View
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Events</h1>
            <p className="text-gray-600 mt-2">
              Discover upcoming events and stay connected with past happenings
            </p>
          </div>

          {/* Tabs for Upcoming/Past Events */}
          <div className="flex mb-6 border-b border-gray-200">
            <button
              className={`py-3 px-6 font-medium ${
                activeTab === "upcoming"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming Events
            </button>
            <button
              className={`py-3 px-6 font-medium ${
                activeTab === "past"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab("past")}
            >
              Past Events
            </button>
          </div>

          {/* Search and Filter Section */}
          <div className="bg-white p-4 rounded-lg shadow mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="size-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search events..."
                  className="w-full pl-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Filter className="size-5 text-gray-600" />
                <select 
                  className="py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Events</option>
                  <option value="networking">Networking</option>
                  <option value="talk">Talks</option>
                  <option value="career">Career</option>
                  <option value="social">Social</option>
                </select>
              </div>
            </div>
          </div>

          {/* Events List */}
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <div 
                  key={event.id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => openEventDetail(event)}
                >
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <h2 className="text-xl font-bold text-gray-900">{event.title}</h2>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {event.type}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 line-clamp-2 mb-4">{event.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-500">
                        <Calendar className="size-4 mr-2 text-blue-600" />
                        <span>{formatDate(event.date)}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-500">
                        <Clock className="size-4 mr-2 text-blue-600" />
                        <span>{event.time}</span>
                      </div>
                      
                      <div className="flex items-center text-gray-500">
                        <MapPin className="size-4 mr-2 text-blue-600" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    
                    <button className="mt-4 flex items-center text-blue-600 hover:text-blue-800 font-medium">
                      View details <ArrowRight className="size-4 ml-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <h3 className="text-xl font-semibold text-gray-800">No events found</h3>
              <p className="text-gray-600 mt-2">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EventsPage;
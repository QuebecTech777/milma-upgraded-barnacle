import { Image as ImageIcon, PlayCircle, Eye, Calendar } from "lucide-react";

export default function GalleryPage() {
  const albums = [
    { id: 1, title: "Annual General Body Meeting 2026", photos: 42, date: "March 10, 2026", cover: "bg-blue-100" },
    { id: 2, title: "New Transport Fleet Inauguration", photos: 15, date: "February 28, 2026", cover: "bg-emerald-100" },
    { id: 3, title: "Farmer Felicitation Ceremony", photos: 86, date: "January 15, 2026", cover: "bg-amber-100" },
    { id: 4, title: "Kozhikode Plant Expansion Tour", photos: 34, date: "December 05, 2025", cover: "bg-purple-100" },
    { id: 5, title: "National Dairy Expo Participation", photos: 120, date: "November 20, 2025", cover: "bg-rose-100" },
    { id: 6, title: "Quality Check Laboratory Opening", photos: 28, date: "October 12, 2025", cover: "bg-indigo-100" },
  ];

  const videos = [
    { id: 1, title: "Our 24-Step Quality Process Explained", duration: "05:24", views: "12.5K" },
    { id: 2, title: "A Day in the Life of a Union Farmer", duration: "12:10", views: "45K" },
    { id: 3, title: "Modern Autonomous Milk Chilling Technology", duration: "08:45", views: "8.2K" },
  ];

  return (
    <div className="flex flex-col min-h-screen py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Media Gallery</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">Explore our organizational highlights, events, and behind-the-scenes through photos and videos.</p>
        </div>

        {/* Photo Albums */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center">
              <ImageIcon className="w-6 h-6 text-blue-600 mr-2" /> Photo Albums
            </h2>
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline">View All</button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {albums.map((album) => (
              <div key={album.id} className="group cursor-pointer">
                <div className={`aspect-[4/3] ${album.cover} rounded-3xl mb-4 overflow-hidden relative shadow-sm group-hover:shadow-md transition-shadow border border-slate-100`}>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-slate-900/20 backdrop-blur-sm transition-all duration-300">
                    <span className="px-4 py-2 bg-white/90 text-slate-900 font-bold rounded-full text-sm shadow-sm backdrop-blur-md">View {album.photos} Photos</span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-slate-900/60 backdrop-blur-md text-white px-3 py-1 text-xs font-semibold rounded-full flex items-center">
                    <ImageIcon className="w-3 h-3 mr-1.5" /> {album.photos}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors mb-1">{album.title}</h3>
                <span className="text-sm text-slate-500 font-medium flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1" /> {album.date}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Video Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center">
              <PlayCircle className="w-6 h-6 text-emerald-600 mr-2" /> Featured Videos
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div key={video.id} className="group cursor-pointer">
                <div className="aspect-video bg-slate-100 rounded-2xl mb-4 relative overflow-hidden shadow-sm group-hover:shadow-lg transition-all duration-300 border border-slate-200">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform text-slate-900 group-hover:text-emerald-600">
                      <PlayCircle className="w-6 h-6 ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white px-2 py-0.5 text-xs font-bold rounded">
                    {video.duration}
                  </div>
                </div>
                <h3 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors mb-1 line-clamp-2">{video.title}</h3>
                <span className="text-sm text-slate-500 font-medium flex items-center">
                  <Eye className="w-3.5 h-3.5 mr-1" /> {video.views} views
                </span>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}

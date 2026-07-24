import React from 'react';
import { TableToolbar } from '../../components/admin/TableToolbar';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { FaImages, FaTrash, FaEdit } from 'react-icons/fa';

export const GalleryCMS = () => {
  const albums = [
    { id: 1, title: "Annual Prize Distribution 2025", category: "Events", imageCount: 45, date: "Aug 15, 2025", status: "Published", thumbnail: "https://images.unsplash.com/photo-1523580494112-071d4574104e?w=600&q=80" },
    { id: 2, title: "Campus Infrastructure Tour", category: "Campus", imageCount: 24, date: "Jul 10, 2025", status: "Published", thumbnail: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=600&q=80" },
    { id: 3, title: "Science Innovation Fair", category: "Events", imageCount: 120, date: "Dec 10, 2024", status: "Published", thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80" },
    { id: 4, title: "New Delhi Branch Inauguration", category: "Campus", imageCount: 8, date: "Oct 20, 2025", status: "Draft", thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" },
  ];

  return (
    <div className="space-y-6">
      <TableToolbar 
        title="Gallery & Media Management" 
        searchPlaceholder="Search albums..."
        onAdd={() => console.log('Create Album')}
        addLabel="Create Album"
        showExport={false}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {albums.map(album => (
          <DashboardCard key={album.id} className="relative group overflow-hidden">
            
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <button className="w-8 h-8 flex items-center justify-center bg-white text-text-secondary hover:text-accent hover:bg-accent/10 rounded-full transition-colors shadow-sm"><FaEdit size={12} /></button>
              <button className="w-8 h-8 flex items-center justify-center bg-white text-text-secondary hover:text-danger hover:bg-danger/10 rounded-full transition-colors shadow-sm"><FaTrash size={12} /></button>
            </div>

            <div className="h-40 w-full relative -mx-6 -mt-6 mb-4">
              <img src={album.thumbnail} alt={album.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded">
                <FaImages /> {album.imageCount}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                  {album.category}
                </span>
                <span className={`text-[10px] font-bold uppercase ${album.status === 'Published' ? 'text-success' : 'text-orange-500'}`}>
                  {album.status}
                </span>
              </div>
              <h3 className="font-bold text-text-primary line-clamp-1 mb-1">{album.title}</h3>
              <p className="text-xs text-text-secondary">Created: {album.date}</p>
            </div>
          </DashboardCard>
        ))}
      </div>
    </div>
  );
};

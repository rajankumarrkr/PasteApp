import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes || []);
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    (paste.title || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <div className="min-h-screen bg-[#1a1b1e] text-white p-4 md:p-8">
      <h1 className="text-4xl font-bold mb-8 text-white">All Pastes</h1>
      
      <input
        className="w-full p-3 rounded-lg bg-[#25262b] text-white mb-6 border border-[#2c2d32] focus:border-gray-600 focus:outline-none focus:ring-1 focus:ring-gray-600 placeholder-gray-500"
        type="search"
        placeholder="Search pastes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-4">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div key={paste?._id} className="border border-[#2c2d32] rounded-lg bg-[#25262b] overflow-hidden hover:border-gray-700 transition-colors duration-200">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2 text-white">{paste?.title}</h2>
                    <div className="text-gray-400 text-sm mb-2 font-mono">
                      {paste?.content?.split('\n').slice(0, 2).join('\n')}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="flex items-center gap-1.5 text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(paste?.createdAt).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </span>
                      <span className="bg-[#1a392b] text-[#4ade80] px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide">
                        CODE
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-1.5">
                    <button 
                      onClick={() => window.location.href = `/?pasteId=${paste?._id}`}
                      className="p-2 hover:bg-[#2c2d32] rounded-lg transition-colors duration-200"
                      title="Edit"
                    >
                      <svg className="w-5 h-5 text-gray-400 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => handleDelete(paste?._id)}
                      className="p-2 hover:bg-[#2c2d32] rounded-lg transition-colors duration-200"
                      title="Delete"
                    >
                      <svg className="w-5 h-5 text-gray-400 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(paste?.content || '');
                        toast.success('Copied to clipboard')
                      }}
                      className="p-2 hover:bg-[#2c2d32] rounded-lg transition-colors duration-200"
                      title="Copy"
                    >
                      <svg className="w-5 h-5 text-gray-400 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => window.location.href = `/pastes/${paste?._id}`}
                      className="p-2 hover:bg-[#2c2d32] rounded-lg transition-colors duration-200"
                      title="View"
                    >
                      <svg className="w-5 h-5 text-gray-400 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <div className="relative">
                      <button 
                        onClick={() => {
                          const shareUrl = `${window.location.origin}/pastes/${paste?._id}`;
                          
                          // Try using Web Share API if available
                          if (navigator.share) {
                            navigator.share({
                              title: paste?.title,
                              text: paste?.content?.substring(0, 100) + '...',
                              url: shareUrl
                            }).then(() => {
                              toast.success('Shared successfully');
                            }).catch((err) => {
                              // Fallback to copying link if share is cancelled or fails
                              navigator.clipboard.writeText(shareUrl);
                              toast.success('Share link copied to clipboard');
                            });
                          } else {
                            // Fallback for browsers without Web Share API
                            navigator.clipboard.writeText(shareUrl);
                            toast.success('Share link copied to clipboard');
                          }
                        }}
                        className="p-2 hover:bg-[#2c2d32] rounded-lg transition-colors duration-200 group"
                        title="Share"
                      >
                        <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className='text-gray-400 text-center py-8'>No pastes found</div>
        )}
      </div>
    </div>
  )
}

export default Paste
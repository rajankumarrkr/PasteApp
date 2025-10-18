import { useEffect, useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);
  
  // Handle keyboard shortcuts
  const createPaste = useCallback(() => {
    if (!title.trim() || !value.trim()) {
      toast.error('Title and content are required');
      return;
    }

    const paste = {
      title: title.trim(),
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    try {
      if (pasteId) {
        dispatch(updateToPastes(paste));
        toast.success('Paste updated successfully');
      } else {
        dispatch(addToPastes(paste));
        toast.success('Paste created successfully');
      }

      // Clear form
      setTitle('');
      setValue('');
      setSearchParams({});
    } catch (error) {
      toast.error('Failed to save paste. Please try again.');
    }
  }, [title, value, pasteId, dispatch, setSearchParams]);

  const handleKeyDown = useCallback((e) => {
    // Ctrl/Cmd + Enter to save
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (title.trim() && value.trim()) {
        createPaste();
      }
    }
    
    // Handle tab in textarea
    if (e.key === 'Tab' && e.target.tagName === 'TEXTAREA') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      
      // Insert tab at cursor position
      setValue(prev => 
        prev.substring(0, start) + '  ' + prev.substring(end)
      );
      
      // Move cursor after tab
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      }, 0);
    }
  }, [title, value, createPaste]);
  // Load paste data when editing
  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      } else {
        toast.error('Paste not found');
        setSearchParams({});
      }
    }
  }, [pasteId, allPastes, setSearchParams]);

  // Add keyboard shortcut listeners
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen bg-[#1a1b1e] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">
          {pasteId ? "Edit Paste" : "Create New Paste"}
        </h1>
        
        <div className="space-y-6">
          <div className="relative group">
            <input
              className="w-full p-4 rounded-lg bg-[#25262b] text-white border border-[#2c2d32] 
                focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500/20 
                placeholder-gray-500 transition-all duration-200"
              type="text"
              placeholder="Enter a descriptive title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <label className="absolute -top-2 left-3 px-1 text-xs font-medium text-gray-400 
              bg-[#25262b] transition-all duration-200 group-focus-within:text-gray-300">
              Title
            </label>
          </div>

          <div className="relative group">
            <textarea
              className="w-full p-4 rounded-lg bg-[#25262b] text-white border border-[#2c2d32] 
                focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500/20 
                placeholder-gray-500 transition-all duration-200 font-mono text-sm
                resize-none min-h-[400px]"
              value={value}
              placeholder="// Enter your code or text here..."
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={20}
            />
            <label className="absolute -top-2 left-3 px-1 text-xs font-medium text-gray-400 
              bg-[#25262b] transition-all duration-200 group-focus-within:text-gray-300">
              Content
            </label>
          </div>

          <div className="flex items-center justify-end gap-4">
            <button
              onClick={() => {
                setTitle('');
                setValue('');
                setSearchParams({});
              }}
              className="px-6 py-2.5 rounded-lg border border-[#2c2d32] text-gray-400
                hover:bg-[#2c2d32] hover:text-white transition-all duration-200 text-sm
                focus:outline-none focus:ring-2 focus:ring-gray-500/20"
            >
              Clear
            </button>
            <button
              onClick={createPaste}
              disabled={!title.trim() || !value.trim()}
              className="px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm
                hover:bg-blue-700 transition-all duration-200 
                focus:outline-none focus:ring-2 focus:ring-blue-500/20
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {pasteId ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Update Paste
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M12 4v16m8-8H4" />
                  </svg>
                  Create Paste
                </span>
              )}
            </button>
          </div>

          {/* Character count and keyboard shortcuts info */}
          <div className="flex items-center justify-between text-xs text-gray-500 mt-4">
            <div>
              {value.length} characters
            </div>
            <div className="flex gap-4">
              <span>Press <kbd className="px-1.5 py-0.5 bg-[#2c2d32] rounded text-gray-400">Tab</kbd> to indent</span>
              <span>Press <kbd className="px-1.5 py-0.5 bg-[#2c2d32] rounded text-gray-400">Ctrl + Enter</kbd> to save</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


export default Home
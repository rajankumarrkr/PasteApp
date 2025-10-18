import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';



const ViewPaste = () => {

  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes || []);

  const paste = allPastes.find((p) => p._id === id);


  return (
   <div>
      <div className='flex flex-row gap-7 place-content-between'>
        <input
          className='p-2 rounded-2xl mt-2 bg-gray-800 text-white w-full'
          type="text"
          placeholder='title'
          value={paste?.title || ''}
          disabled
        />
        {/* <button
          onClick={createPaste}
          className='p-1 rounded-2xl mt-2 w-[66%] pl-4'>
          {
            pasteId ? "Update My paste"
              : "Create My Paste"
          }

        </button> */}
      </div>
      <div className='mt-8'>
        <textarea
          className='rounded-2xl mt-4 min-w-[500px] p-4 bg-gray-800 text-white w-full'
          value={paste?.content || ''}
          placeholder='content'
          disabled
          rows={20}
        />
      </div>
    </div>
  )
}

export default ViewPaste
import { FileLock, Plus, Search, Settings } from 'lucide-react'
import AllDocs from '../components/AllDocs'
import SettingsPopup from "../components/Settings"
import { useRef, useState } from 'react'
import DocUpload from '../components/DocUpload'
import SearchBox from '../components/SearchBox'

const Home = () => {

  const [showSettings, setShowSettings] = useState(false);
  const [showDocUpload, setShowDocUpload] = useState(false);
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [documentId, setDocumentId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const settingBtnRef = useRef(null);
  const searchBtnRef = useRef(null);
  const uploadBtnRef = useRef(null);


  return (

    <section className="relative min-h-screen p-3.5 dark:bg-slate-950 bg-slate-200 ">

      <nav className="dark:bg-slate-900/50 bg-slate-50 w-full px-4 py-3 flex items-center justify-between rounded-t-xl text-orange-500">
        <h1 className="font-teko text-3xl inline-block " > <FileLock className="inline-block mb-1.5" /> Digi Docs</h1>
        <div>
          <button ref={searchBtnRef} className='pr-3 hover:scale-105 transition-transform duration-200 cursor-pointer' onClick={() => { setShowSearchBox(true) }}><Search /> </button>
          <button ref={settingBtnRef} className="hover:rotate-180 transition-transform duration-200 cursor-pointer" onClick={() => { setShowSettings(true) }} ><Settings strokeWidth={1.5} /></button>
        </div>
      </nav>

      {/* Doc cards */}
      <div className="dark:bg-slate-900/50 bg-slate-50 rounded-b-xl min-h-full overflow-y-auto scroll-smooth">
        <AllDocs searchTerm={searchTerm} setShowDocUpload={setShowDocUpload} setDocumentId={setDocumentId} />
      </div>

      {/* Add docs */}
      <button ref={uploadBtnRef} onClick={() => { setShowDocUpload(true); setDocumentId(null) }} className="fixed bottom-15 right-15 max-sm:bottom-5 max-sm:right-5 bg-orange-500 text-slate-800 p-2 rounded-full shadow hover:rotate-90 transition-transform duration-300 z-10 cursor-pointer">
        <Plus size={34} strokeWidth={1.7} />
      </button>

      {/* Search box */}
      {showSearchBox && <SearchBox setShowSearchBox={setShowSearchBox} searchBtnRef={searchBtnRef} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}

      {/* Settings popup model */}
      {showSettings && <SettingsPopup setShowSettings={setShowSettings} settingBtnRef={settingBtnRef} />}

      {/* Doc upload model */}
      {showDocUpload && <DocUpload setShowDocUpload={setShowDocUpload} uploadBtnRef={uploadBtnRef} documentId={documentId} />}

    </section>

  )
}

export default Home
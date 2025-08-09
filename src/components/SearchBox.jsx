import { Search } from 'lucide-react'
import { useEffect, useRef } from 'react'

const SearchBox = ({ setShowSearchBox, searchBtnRef, searchTerm, setSearchTerm }) => {

    const searchBoxRef = useRef();

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (searchBoxRef.current && !searchBoxRef.current.contains(e.target) && !searchBtnRef.current.contains(e.target)) {
                setShowSearchBox(false);
            }
        }
        document.addEventListener('pointerdown', handleOutsideClick);
        return () => {
            document.removeEventListener('pointerdown', handleOutsideClick);
        }
    }, [])

    return (
        <div ref={searchBoxRef} className=' w-11/12 max-w-[360px] fixed top-16 left-1/2 -translate-x-1/2 flex flex-row  items-center gap-2 px-2 py-1 rounded-lg z-10 border border-slate-700/20 bg-slate-200 dark:bg-slate-900 dark:text-slate-50 shadow-2xl animate-popIn'>
            <Search />  <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value.toLocaleUpperCase())} type="text" autoFocus placeholder=" Document name" className='p-2 outline-0 uppercase' />
        </div>
    )
}

export default SearchBox
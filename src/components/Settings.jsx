import { LogOut, MoonStar, Phone, Sun, X } from "lucide-react"
import { auth } from "../config/firebase"
import { useTheme } from '../context/ThemeContext'
import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";

const SettingsPopup = ({ setShowSettings, settingBtnRef }) => {

    const queryClient = useQueryClient();
    const { theme, setTheme } = useTheme();
    const settingsRef = useRef(null);
    

    // Handle outside click.
    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (settingsRef.current && !settingBtnRef.current.contains(e.target) && !settingsRef.current.contains(e.target)) {
                setShowSettings(false);
            }
        };

        document.addEventListener("pointerdown", handleOutsideClick);

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);
        }
    }, [])


    return (
        <div ref={settingsRef} className="max-w-[400px] w-full fixed bottom-0 left-1/2 -translate-x-1/2 z-20 p-3.5 dark:bg-slate-900 bg-slate-50 dark:text-orange-50 text-slate-900 rounded-t-xl shadow-2xl animate-popUp">
            <h1 className="flex flex-row justify-between text-[1.15em]">Settings <button onClick={() => setShowSettings(false)} className="hover:text-red-600 cursor-pointer"><X /></button> </h1>

            <div className="flex flex-row items-center gap-5 py-3 border-b dark:border-slate-700/50 border-slate-400/50">
                <img src="/avatar.png" alt="" className="w-[60px] border border-slate-700/50 rounded-full p-1.5" />
                <p className="inline-block"><Phone strokeWidth={1.5} size={20} className="inline-block mr-2 text-green-600" />{auth.currentUser?.phoneNumber || auth.currentUser?.email || '001234567'}</p>
            </div>
            <div className="py-4 flex flex-row items-center gap-5">
                <button onClick={() => { queryClient.clear(); auth.signOut()}} className="flex flex-col items-center gap-0.5 text-sm"><LogOut size={44} className="dark:bg-slate-800/50 bg-slate-200/50 p-3 outline-1 outline-slate-700/50 rounded-full hover:text-orange-500 cursor-pointer" /><p>Logout</p></button>
                <button onClick={() => theme === "dark" ? setTheme('light') : setTheme('dark')} className="flex flex-col items-center gap-0.5 text-sm">{theme === 'dark' ? <Sun size={44} className="dark:bg-slate-800/50 bg-slate-200/50 p-3 outline-1 outline-slate-700/50 rounded-full hover:text-orange-500 cursor-pointer" /> : <MoonStar size={44} className="dark:bg-slate-800/50 bg-slate-200/50 p-3 outline-1 outline-slate-700/50 rounded-full hover:text-orange-500 cursor-pointer" />}<p>Theme</p></button>
            </div>
        </div>
    )
}

export default SettingsPopup
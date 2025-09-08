import { useState } from "react";
import SavedMediaModal from "./Modal/SavedMediaModal"

export default function Navbar({ apiKey }: { apiKey: string }) {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="flex align-middle justify-between p-4 w-full bg-stone-900 text-stone-400">
            <div className="flex-1"></div>
            <div className="page-title flex-1 flex items-center justify-center">
                <h1 className="text-xl font-bold h-min">Media Watchlist</h1>
            </div>
            <div className="flex flex-1 align-middle justify-end">
                <div className="saved-list-button
                    flex flex-row align-middle gap-1 cursor-pointer
                    px-4 py-2
                    rounded-full
                    transition-colors ease-in-out duration-300
                    border-2 border-stone-700 
                    hover:bg-stone-800 
                "
                    onClick={() => setIsOpen(true)}
                >
                    <span className="material-symbols-rounded">
                        bookmark_heart
                    </span>
                    Saved list
                </div>
                <SavedMediaModal open={isOpen} apiKey={apiKey} onClose={() => setIsOpen(false)} />
            </div>
        </header>
    )
}
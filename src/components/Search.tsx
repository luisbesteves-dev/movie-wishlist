export default function Search({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }) {

    return (
        <div className="search flex flex-col justify-center items-center w-full mt-30 mb-8 gap-6">
            <label htmlFor="search-bar" className="text-2xl font-light text-stone-400">Search for a 🎬Movie or a 📺Series</label>
            <input
                type="text"
                name="search-bar"
                id="search-bar"
                className="w-150 p-2 rounded-full bg-stone-600"
                placeholder="type a name here..."
                value={value}
                onChange={onChange} />
        </div>
    );
}
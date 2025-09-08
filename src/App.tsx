import { useEffect, useState, type ReactElement } from 'react'
import './App.css'
import Navbar from './components/navbar';
import Card from './components/Card';
import Search from './components/Search';

interface Media {
  "imdbID": string,
  "Title": string;
  "Year": string;
  "Runtime": string;
  "Genre": string;
  "Type": string;
  "Country": string;
  "Language": string;
  "Poster": string
}

function App() {

  const [mediaList, setMediaList] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<boolean | null>(null);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const apiKey = "af32fd8f";
  let mediaListContent: ReactElement[] | string = "";

  // Debounce logic
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 1000); // wait 1 seconds after last keystroke

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    if (!debouncedSearch || debouncedSearch.trim() === '' || debouncedSearch.length < 3) {
      setMediaList([]);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);


    const apiUrl = `https://www.omdbapi.com/?s=${search}&apikey=${apiKey}`
    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        if ('Error' in data) {
          const error = data.Error;
          setError(error);
          setMediaList([]);
        }

        if ('Search' in data) {
          const mediaData = data.Search;
          if (Array.isArray(mediaData)) {
            setMediaList(mediaData)
          } else {
            setMediaList([mediaData])
          }
        }

        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, [debouncedSearch, search, apiKey]);



  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
  }

  if (mediaList && mediaList != undefined && mediaList.length > 0) {
    mediaListContent = (mediaList?.map((media) => (
      <Card listMode={false} key={media.imdbID}
        id={media.imdbID}
        apiKey={apiKey}
      />
    )))
  } else {
    mediaListContent = ""
  }

  return (
    <>
      <div className="flex flex-col w-full h-auto mb-40 items-center">
        <Navbar apiKey={apiKey} />
        <Search value={search} onChange={handleChange} />
        {loading && <p className='text-stone-400'>Loading...</p>}
        {error && <p className='text-stone-400'>Error: {error}</p>}

        <div className="media-list grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] w-full gap-4 px-20">
          {
            mediaListContent
          }
        </div>
      </div>
    </>
  );
}

export default App

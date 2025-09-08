import { useEffect, useState } from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";        // filled heart
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"; // outlined heart
import StarRateRoundedIcon from '@mui/icons-material/StarRateRounded';

interface DetailedMediaInfo {
    "imdbID": string;
    "imdbRating": string;
    "Title": string;
    "Year": string;
    "Runtime": string;
    "Genre": string;
    "Type": string;
    "Plot": string;
    "Country": string;
    "Language": string;
    "Poster": string;
}

export default function Card({ id, listMode, apiKey }: { id: string; listMode: boolean; apiKey: string; }) {
    const [saved, setSaved] = useState(false);
    const [cardInfo, setCardInfo] = useState<DetailedMediaInfo>({
        imdbID: "",
        imdbRating: "",
        Title: "",
        Year: "",
        Runtime: "",
        Genre: "",
        Type: "",
        Plot: "",
        Country: "",
        Language: "",
        Poster: "",
    });

    const [showMoreInfo, setShowMoreInfo] = useState(false);

    useEffect(() => {
        const apiUrl = `https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`
        const fetchData = async () => {
            try {
                const response = await fetch(apiUrl);
                const data = await response.json();

                setCardInfo({
                    imdbID: id || "",
                    imdbRating: data.imdbRating || "",
                    Title: data.Title || "",
                    Year: data.Year || "",
                    Runtime: data.Runtime || "",
                    Genre: data.Genre || "",
                    Type: data.Type || "",
                    Plot: data.Plot || "",
                    Country: data.Country || "",
                    Language: data.Language || "",
                    Poster: data.Poster || "",
                });

            } catch (error) {
                console.error("Error fetching:", error);
            }
        };
        fetchData();
    }, [id, apiKey]); // Runs only once

    // Load initial saved state
    useEffect(() => {
        const savedMediaList = localStorage.getItem("savedMedia") || "";
        setSaved(savedMediaList.split(",").includes(id));

    }, [id]);

    function saveFavoriteLocaly() {
        const savedMediaList = localStorage.getItem("savedMedia") || "";
        let updatedMediaList: string[];

        if (saved) {
            // remove
            updatedMediaList = savedMediaList.split(",").filter(item => item !== id);
            setSaved(false);
        } else {
            // add
            updatedMediaList = [...new Set([...savedMediaList.split(",").filter(Boolean), id])];
            setSaved(true);
        }

        if (updatedMediaList.length > 0) {
            localStorage.setItem("savedMedia", updatedMediaList.join(","));
        } else {
            localStorage.removeItem("savedMedia");
        }
    }

    const cardGridLayout = (
        <div
            className="media-card group w-full relative overflow-hidden rounded-lg"
            onMouseEnter={() => setShowMoreInfo(true)}
            onMouseLeave={() => setShowMoreInfo(false)}

        >
            <img
                src={cardInfo.Poster}
                alt="placeholder-image"
                className="w-full h-full"
                onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/300x424?text=Image+not+available"
                }}
            />

            <div onClick={saveFavoriteLocaly}
                className=" 
                    absolute z-3
                    top-4 right-4
                    w-10 h-10
                    rounded-full
                    bg-white/30 
                    backdrop-blur-md 
                    border border-white/20 
                    shadow-lg 
                    flex items-center justify-center
                    cursor-pointer
                    transition-transform duration-200 ease-in-out hover:scale-110 
                    transition-colors duration-100 ease-linear active:bg-white/50
                ">
                {saved ? (
                    <FavoriteIcon style={{ color: "black", fontSize: 20 }} />
                ) : (
                    <FavoriteBorderIcon style={{ color: "black", fontSize: 20 }} />
                )}
            </div>

            <div
                className="
                    over-layer
                    absolute z-2
                    bottom-0 left-0 w-full h-1/3 
                    flex flex-col justify-start items-start
                    p-4
                    text-white
                    transition-all duration-300 ease-in-out group-hover:h-4/5 
                "
            >
                <div className="media-info w-full h-full flex flex-col  justify-end items-start group-hover:min-h-4/5">
                    <h1 className="font-bold text-base/5">{cardInfo.Title}</h1>
                    <div className="flex flex-row align-bottom">
                        <p className="text-sm font-light">({cardInfo.Year}) | {cardInfo.Type} | {cardInfo.imdbRating}</p>
                        <StarRateRoundedIcon sx={{ fontSize: '1.1rem' }} />
                    </div>
                    <p
                        className={`
                            flex-1 overflow-auto ${showMoreInfo ? "visible" : "hidden"}
                            text-sm
                        `}>
                        {cardInfo.Plot}
                    </p>
                </div>
            </div>

            <div className="
                background-overlay
                absolute z-1
                bottom-0 left-0 h-full w-full
                bg-linear-to-t from-stone-900/100 from-15% to-stone-900/0 to-80%
                transition-all duration-300 ease-in-out group-hover:h-30/5
            "></div>
        </div>
    );

    const cardListLayout = (
        <div className="card w-full h-50 min-h-50 relative rounded-md overflow-hidden">
            <img
                src={cardInfo.Poster}
                alt="placeholder-image"
                className="h-full w-1/4 object-cover"
                onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/300x424?text=Image+not+available"
                }}
            />
            <div className="
                overlay-gradient
                absolute inset-0 z-1
                bg-linear-to-l from-stone-900/100 from-78% to-stone-900/0 to-82%
            "></div>

            <div onClick={saveFavoriteLocaly}
                className=" 
                    absolute z-3
                    top-4 right-4
                    w-10 h-10
                    rounded-full
                    bg-white/30 
                    backdrop-blur-md 
                    border border-white/20 
                    shadow-lg 
                    flex items-center justify-center
                    cursor-pointer
                    transition-transform duration-200 ease-in-out hover:scale-110 
                    transition-colors duration-100 ease-linear active:bg-white/50
                ">
                {saved ? (
                    <FavoriteIcon style={{ color: "black", fontSize: 20 }} />
                ) : (
                    <FavoriteBorderIcon style={{ color: "black", fontSize: 20 }} />
                )}
            </div>

            <div
                className="
                    absolute z-2
                    bottom-0 right-0 h-full w-3/4
                    flex flex-col justify-start items-start
                    py-4 pr-4
                    text-white
                    transition-all duration-300 ease-in-out group-hover:h-4/5 
                "
            >
                <div className="media-info w-full h-full flex flex-col  justify-end items-start group-hover:min-h-4/5">
                    <h1 className="font-bold text-base/5 w-3/4">{cardInfo.Title}</h1>
                    <div className="flex flex-row align-bottom">
                        <p className="text-sm font-light">({cardInfo.Year}) | {cardInfo.Type} | {cardInfo.imdbRating}</p>
                        <StarRateRoundedIcon sx={{ fontSize: '1.1rem' }} />
                    </div>
                    <p className="text-sm italic w-3/4 text-stone-500">{cardInfo.Genre}</p>
                    <p
                        className={`
                            flex-1 overflow-auto
                            text-sm
                            text-stone-500
                        `}>
                        {cardInfo.Plot}
                    </p>
                </div>
            </div>
        </div>
    );

    return (
        listMode ?
            cardListLayout
            :
            cardGridLayout
    )
}
// тримує масив фільмів і передає їх для відображення.
// import { useEffect, useState } from "react";
// import type { IMovie } from "../../models/IMovie.ts";
// import type { IGenre } from "../../models/IGenre.ts";
// import {getMoviesPage, getGenresMovie, } from "../../service/api.sevice.tsx";
// import './MoviesList.css'
// import PaginationComponent from "../../pagination/PaginationComponent.tsx";
// import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";
// import {useSearchParams} from "react-router-dom";
//
// export const MoviesList = () => {
//
//     const [query]=useSearchParams({page:'1'});
//     //
//     const [movies, setMovies] = useState<IMovie[]>([]);
//
//     const [genres, setGenres] = useState<IGenre[]>([]);
//     // sortOrderMovie - зберігає вибраний напрямок сортування.
//     //  setSortOrderMovies- змінює цей напрямок,useState<string>(" ")-початкове значення порожнє, тобто
//     //  фільми спочатку показуються у звичайному порядку.
//     const [sortOrderMovies, setSortOrderMovies] = useState<string>(" ");
//
//     useEffect(() => {
//         let currentPage=Number(query.get('page') || 1);
//
//         getMoviesPage(currentPage).then((movies) => {
//             setMovies(movies);
//         });
//     }, [query]);
//
//     useEffect(() => {
//         getGenresMovie().then(value => {
//             setGenres(value.genres);
//         });
//     }, []);
//
//     //створюю сортувальний масив.[...movies]-копія мвсива тому що sort змінює початковий масив
//     const sortedMovies=[...movies].sort((a,b)=>{
//         //від більшого до меншого.
//         if(sortOrderMovies ==='desc'){
//           return  b.vote_average-a.vote_average
//         }
//         // від меншого до більшого.
//         if (sortOrderMovies==='asc'){
//             return  a.vote_average-b.vote_average
//         }
//         //якщо сортуванн яне вибрано то залишаеться початковий стан
//         return 0;
//     })
//
//
//     return (
//         <div className="movies-list">
//             <div className="sort-buttons">
//                 <button onClick={() => setSortOrderMovies("des")}>
//                     Rating ↓
//                 </button>
//
//                 <button onClick={() => setSortOrderMovies("asc")}>
//                     Rating ↑
//                 </button>
//             </div>
//
//             {
//                 sortedMovies.map((movie) =>
//                     <MoviesListCard
//                         key={movie.id}
//                         movie={movie}
//                         genres={genres}
//                     />
//                 )
//             }
//             <PaginationComponent />
//         </div>
//     );
// };
//
// export default MoviesList;


// Тримаю масив фільмів і передаю їх для відображення.
import { useEffect, useState } from "react";
import type { IMovie } from "../../models/IMovie.ts";
import type { IGenre } from "../../models/IGenre.ts";
import {getMoviesPage, getGenresMovie} from "../../service/api.sevice.tsx";
import './MoviesList.css'
import PaginationComponent from "../../pagination/PaginationComponent.tsx";
import MoviesListCard from "../moviesListCard/MoviesListCard.tsx";
import {useSearchParams} from "react-router-dom";

export const MoviesList = () => {

    // Отримую параметри сторінки з URL
    const [query] = useSearchParams({page:'1'});

    // Зберігаю масив фільмів
    const [movies, setMovies] = useState<IMovie[]>([]);

    // Зберігаю масив жанрів
    const [genres, setGenres] = useState<IGenre[]>([]);

    // Зберігаю вибраний напрямок сортування
    const [sortOrderMovies, setSortOrderMovies] = useState<string>(" ");

    // Зберігаю стан відкриття списку сортування
    const [showSort, setShowSort] = useState<boolean>(false);

    // Завантажую фільми відповідно до номера сторінки
    useEffect(() => {

        // Отримую номер поточної сторінки з URL
        const currentPage = Number(query.get('page') || 1);

        // Отримую фільми з API
        getMoviesPage(currentPage).then((movies) => {
            setMovies(movies);
        });

    }, [query]);

    // Завантажую жанри фільмів
    useEffect(() => {
        getGenresMovie().then(value => {
            setGenres(value.genres);
        });
    }, []);

    // Створюю копію масиву фільмів для сортування
    const sortedMovies = [...movies].sort((a, b) => {

        // Сортую від більшого рейтингу до меншого
        if (sortOrderMovies === 'desc') {
            return b.vote_average - a.vote_average;
        }

        // Сортую від меншого рейтингу до більшого
        if (sortOrderMovies === 'asc') {
            return a.vote_average - b.vote_average;
        }

        // Якщо сортування не вибрано, залишаю початковий порядок
        return 0;
    });

    return (
        <div className="movies-list">

            <div className="sort-buttons">

                {/* Кнопка відкриття та закриття списку */}
                <button onClick={() => setShowSort(!showSort)}>
                    Sort
                </button>

                {/* Показую варіанти сортування, якщо список відкритий */}
                {
                    showSort &&
                    <div className="sort-options">

                        <button onClick={() => {
                            setSortOrderMovies("desc");
                            setShowSort(false);
                        }}>
                            Rating ↓
                        </button>

                        <button onClick={() => {
                            setSortOrderMovies("asc");
                            setShowSort(false);
                        }}>
                            Rating ↑
                        </button>

                    </div>
                }

            </div>

            {
                sortedMovies.map((movie) =>
                    <MoviesListCard
                        key={movie.id}
                        movie={movie}
                        genres={genres}
                    />
                )
            }

            <PaginationComponent />

        </div>
    );
};

export default MoviesList;

// TMDB API 설정
const API_KEY = 'bfbe5af3502eeace1ebc5a5dd5792c2d';
const API_URL = 'https://api.themoviedb.org/3/movie/now_playing';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// DOM 요소
const moviesContainer = document.getElementById('movies-container');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const header = document.querySelector('.header');

// 스크롤 시 헤더 배경 변경
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        loadingElement.style.display = 'block';
        errorElement.style.display = 'none';
        moviesContainer.innerHTML = '';

        const response = await fetch(`${API_URL}?api_key=${API_KEY}&language=ko-KR&page=1`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        loadingElement.style.display = 'none';
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            showError('영화를 찾을 수 없습니다.');
        }
    } catch (error) {
        loadingElement.style.display = 'none';
        showError('영화를 불러오는 중 오류가 발생했습니다: ' + error.message);
        console.error('Error fetching movies:', error);
    }
}

// 영화 표시
function displayMovies(movies) {
    moviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}` 
        : null;
    
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    const releaseDate = movie.release_date 
        ? new Date(movie.release_date).toLocaleDateString('ko-KR') 
        : '개봉일 미정';
    
    card.innerHTML = `
        ${posterPath 
            ? `<img src="${posterPath}" alt="${movie.title}" class="movie-poster">` 
            : `<div class="movie-poster placeholder">포스터 없음</div>`
        }
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-rating">${rating}</div>
            <div class="movie-date">${releaseDate}</div>
        </div>
    `;
    
    // 클릭 이벤트 (선택사항)
    card.addEventListener('click', () => {
        console.log('영화 클릭:', movie.title);
        // 여기에 상세 정보 모달을 추가할 수 있습니다
    });
    
    return card;
}

// 에러 표시
function showError(message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// 페이지 로드 시 영화 가져오기
document.addEventListener('DOMContentLoaded', fetchMovies);


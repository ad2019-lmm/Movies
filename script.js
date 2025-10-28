(function () {
  const gridEl = document.getElementById('grid');
  const statusEl = document.getElementById('status');

  const { apiKey, language, imageBase } = window.TMDB_CONFIG || {};

  async function fetchNowPlaying(page = 1) {
    const url = new URL('https://api.themoviedb.org/3/movie/now_playing');
    url.searchParams.set('api_key', apiKey);
    url.searchParams.set('language', language);
    url.searchParams.set('page', String(page));

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error('네트워크 오류: ' + res.status);
    return res.json();
  }

  function createCard(movie) {
    const posterPath = movie.poster_path ? imageBase + movie.poster_path : null;

    const card = document.createElement('article');
    card.className = 'card';
    card.title = movie.title || movie.name || '';

    if (posterPath) {
      const img = document.createElement('img');
      img.className = 'poster';
      img.src = posterPath;
      img.alt = movie.title || '포스터';
      img.loading = 'lazy';
      card.appendChild(img);
    } else {
      const fallback = document.createElement('div');
      fallback.className = 'fallback-title';
      fallback.textContent = movie.title || '제목 없음';
      card.appendChild(fallback);
    }

    const meta = document.createElement('div');
    meta.className = 'meta';
    const title = document.createElement('h3');
    title.className = 'title';
    title.textContent = movie.title || '제목 없음';
    meta.appendChild(title);
    card.appendChild(meta);

    return card;
  }

  async function init() {
    if (!apiKey) {
      statusEl.textContent = 'API 키가 설정되지 않았습니다.';
      return;
    }

    statusEl.textContent = '불러오는 중...';
    try {
      const data = await fetchNowPlaying(1);
      const results = Array.isArray(data.results) ? data.results : [];

      if (!results.length) {
        statusEl.textContent = '표시할 영화가 없습니다.';
        return;
      }

      const fragment = document.createDocumentFragment();
      results.forEach((m) => fragment.appendChild(createCard(m)));
      gridEl.appendChild(fragment);
      statusEl.textContent = '';
    } catch (err) {
      console.error(err);
      statusEl.textContent = '데이터를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.';
    }
  }

  init();
})();



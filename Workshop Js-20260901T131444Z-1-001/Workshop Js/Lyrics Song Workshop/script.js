const form = document.getElementById('form')
const search = document.getElementById('search')
const result = document.getElementById('result')
const more = document.getElementById('more')

const apiURL = "https://api.lyrics.ovh"
// .trim(); ลบช่องว่าง
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const songtxt = search.value.trim();

    if (!songtxt) {
        alert('ป้อนข้อมูลไม่ถูกต้อง')
    } else {
        searchLyrics(songtxt);
    }
})

// เป็นการดึงข้อมูลจากAPI
async function searchLyrics(song) {
    const res = await fetch(`${apiURL}/suggest/${song}`);
    const allSong = await res.json();
    showData(allSong);
}

function showData(songs) {
    // (song => ในที่นี้คือค่าของ songs.data เพราะ.map()เป็นเมธอดที่ทำงานในอาเรย์
    result.innerHTML = `
    <ul class="songs">
    ${songs.data.map((song) =>
        `<li>
        <span>
             <strong>${song.artist.name}</strong> - ${song.title}
        </span>
        <button class="btn"
            data-artist="${song.artist.name}"
            data-song="${song.title}"
        >ดูเนื้อเพลง</button>
        </li>`
    ).join("")}
    </ul>
    `
    if (songs.next || songs.prev) {
        more.innerHTML = 
        `
        ${songs.prev ? `<button class="btn" onclick="getMoreSongs('${songs.prev}')">ก่อนหน้า</button>` : ''}
        ${songs.next ? `<button class="btn" onclick="getMoreSongs('${songs.next}')">ถัดไป</button>` : ''}
        `
    } else {
        more.innerHTML = ""
    }
}

async function getMoreSongs(songsUrl) {
    const res = await fetch(`https://cors-anywhere.herokuapp.com/${songsUrl}`);
    const allSong = await res.json();
    showData(allSong);
}

result.addEventListener('click', e => {
    const clickEl = e.target
    if (clickEl.tagName = "BUTTON") {
        const artist = clickEl.getAttribute('data-artist')
        const songName = clickEl.getAttribute('data-song')

        getLyrics(artist, songName)
    }
})

async function getLyrics(artist, songName) {
    const res = await fetch(`${apiURL}/v1/${artist}/${songName}`);
    const data = await res.json();
    const lyrics = data.lyrics.replace(/(\r\n|\r|\n)/g,"<br>");
    if (lyrics) {
        result.innerHTML = `<h2><span>
             <strong>${artist}</strong> - ${songName}
        </span></h2>
            <span>${lyrics}</span>
        `
    } else {
        result.innerHTML = `<h2><span>
        <strong>${artist}</strong> - ${songName}
   </span></h2>
       <span>ไม่มีเนื้อเพลง</span>
   `
    }
    more.innerHTML = '';
}

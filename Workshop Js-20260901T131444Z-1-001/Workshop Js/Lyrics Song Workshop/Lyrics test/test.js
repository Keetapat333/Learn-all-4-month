const form = document.getElementById("form")
const search = document.getElementById("search")
const result = document.getElementById("result")
const more = document.getElementById("more")

const apiURL = "https://api.lyrics.ovh"
// function oncLick() {
//     alert('ok')
// }

// oncLick = ()=> {
//     alert("ok")
// }

// search.addEventListener('click',oncLick)

form.addEventListener('submit', (e)=> {
    e.preventDefault()
    const songText = search.value.trim()

    if (!songText) {
        alert('Incorrect')
    }else{
        searchLyrics(songText)
    }
})

async function searchLyrics(song) {
    const res = await fetch(`${apiURL}/suggest/${song}`)
    const allSong = await res.json()
    showData(allSong)
    console.log(allSong)
}

function showData(songs) {
    result.innerHTML = `
        <ul class="songs">
        ${songs.data.map( (song)=> `
                <li>
                <span>
                    <strong>${song.artist.name}</strong> - ${song.album.title}
                </span>
                <button class="btn" song-artist="${song.artist.name}" song-title="${song.album.title}">
                    View
                </button>
                </li>
            `).join("")}
        </ul>
    `
    if (songs.next || songs.prev) {
        // เงื่อนไข ? ค่าถ้าจริง : ค่าถ้าเท็จ    แบบย่อ
        more.innerHTML = `
        ${songs.prev ? `<button class="btns" onclick="getMoreSongs('${songs.prev}')">Prev</button>`:""} 
        ${songs.next ? `<button class="btns" onclick="getMoreSongs('${songs.next}')">Next</button>`:""} 
        `
    }else {
        more.innerHTML=""
    }
}

async function getMoreSongs(songsUrl) {
    const res = await fetch(`https://cors-anywhere.herokuapp.com/${songsUrl}`)
    const allSong = await res.json()
    showData(allSong)
}

result.addEventListener('click', (e)=>{
    const clickLyrics = e.target
    if (clickLyrics.tagName = "BUTTON") {
        const artist = clickLyrics.getAttribute('song-artist')
        const songName = clickLyrics.getAttribute('song-title')

        viewLyrics(artist, songName)
    }
})

async function viewLyrics(artist, songName) {
    const res = await fetch(`${apiURL}/v1/${artist}/${songName}`)
    const data = await res.json()
    const lyrics = data.lyrics.replace(/(\r\n|\r|\n)/g,"<br>")

    if (lyrics) {
        result.innerHTML=`
            <h2>
              <span>
                <strong>${artist}</strong>
              ${songName}</span>
            </h2>
            <span>${lyrics}</span>
        `
    }else{result.innerHTML = `<h2><span>
        <strong>${artist}</strong> - ${songName}
   </span></h2>
       <span>ไม่มีเนื้อเพลง</span>
   `
    }
    more.innerHTML = '';
}


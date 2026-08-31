const songs = [
        {
                "song-name" : "Dani California",
                "length": "4:42",
                "artist-name" : "Red Hot Chili Peppers",
                "album" : "Stadium Arcadium",
                "song_id" : "assets/music/Dani California.mp3"
        },
        {
                "song-name" : "Dracula",
                "length": "3:25",
                "artist-name" : "Tame Impala",
                "album" : "Deadbeat",
                "song_id" : "assets/music/Dracula.mp3"
        },
        {
                "song-name" : "Sweet Emotion",
                "length": "4:34",
                "artist-name" : "Aerosmith",
                "album" : "Toys in the Attic",
                "song_id" : "assets/music/Sweet Emotion.mp3"},

        {
                "song-name" : "Two Princes",
                "length" : "4:18",
                "artist-name" : "Spin Doctors",
                "album" : "Pocket Full of Kryptonite",
                "song_id" : "assets/music/Two Princes.mp3"

        },

        {
                "song-name" : "A Horse With No Name",
                "length" : "4:12",
                "artist-name" : "America",
                "album" : "America",
                "song_id" : "assets/music/A Horse With No Name.mp3"

        },

        {
                "song-name" : "Reminiscing",
                "length" : "4:18",
                "artist-name" : "Little River Band",
                "album" : "Sleeper Catcher",
                "song_id" : "assets/music/Reminiscing.mp3"
        },
        {
                "song-name" : "Don't Look Back",
                "length" : "5:58",
                "artist-name" : "Boston",
                "album" : "Don't Look Back",
                "song_id" : "assets/music/Don't Look Back.mp3"
        },
        {
                "song-name" : "Who's Crying Now",
                "length" : "5:03",
                "artist-name" : "Journey",
                "album" : "Escape",
                "song_id" : "assets/music/Who's crying now.mp3"
        }



        // ["Dracula","3:24","Tame Impala","Deadbeat"],
        // ["Sweet Emotion","4:33","Aerosmith","Toys in the Attic"]
]

//current song is song id
current_song = ""
is_playing = false
now_playing = document.getElementById("now_playing")
current_album_cover = document.getElementById("album_art")
audio = document.getElementById("audio")
audio_source = document.getElementById("audio_source")


album_covers = {
        "Stadium Arcadium" : "assets/Stadium Arcadium.jpg",
        "Deadbeat" : "assets/Deadbeat.webp",
        "Toys in the Attic" : "assets/Toys in the Attic.jpg",
        "Pocket Full of Kryptonite" : "assets/Pocket Full of Kryptonite.webp",
        "America" : "assets/America.jpg",
        "Sleeper Catcher" : "assets/Sleeper Catcher.jpg",
        "Don't Look Back" : "assets/Don't Look Back.webp",
        "Escape" : "assets/Escape.jpg"

}

vinyl = document.getElementById("play_vinyl")
// console.log("vinyl", vinyl)
var rotate_angle = 0;
function rotate_disk(){
        // console.log(rotate_angle)
        rotate_angle += 1;
        vinyl.style.rotate = rotate_angle+"deg";
}
id = null
function playing(){
        is_playing = !is_playing
        console.log(is_playing)
        button_icon = document.getElementById("play_pause_button")
        if (is_playing && !audio.ended ){ //TODO: vinyl spin
                id = setInterval(rotate_disk, 10);
                audio.play();
                current_time_event = setInterval(update_time,10);
                // button_icon.classList.remove("fa-solid fa-pause");
                // button_icon.classList.add("fa-solid fa-play");
                document.getElementById("play_button").innerHTML = '<i class="fa-solid fa-pause" id="play_pause_icon"></i>'
        }
        else{
                clearInterval(id);
                clearInterval(current_time_event)
                audio.pause();
                // button_icon.classList.remove("fa-solid fa-play");
                // button_icon.classList.add("fa-solid fa-pause");
                document.getElementById("play_button").innerHTML = '<i class="fa-solid fa-play" id="play_pause_icon"></i>'
        }
}

function stop_playing(){
        is_playing = false
        console.log(is_playing)
        button_icon = document.getElementById("play_pause_button")

        clearInterval(id);
        clearInterval(current_time_event)
        audio.pause();
        // button_icon.classList.remove("fa-solid fa-play");
        // button_icon.classList.add("fa-solid fa-pause");
        document.getElementById("play_button").innerHTML = '<i class="fa-solid fa-play" id="play_pause_icon"></i>'
        //todo someday: call this inside of playing
        vinyl.style.rotate = "0deg";

}

async function update_time(){
        document.getElementById("progress_part").style.width = audio.currentTime/audio.duration * 100+"%";
        console.log(audio.currentTime/audio.duration * 100)

        if (audio.currentTime % 60 >= 10){
                document.getElementById("start_time").innerHTML = ~~(audio.currentTime/60) + ":" + ~~(audio.currentTime % 60);
        }
        else{
                document.getElementById("start_time").innerHTML = ~~(audio.currentTime/60) + ":" + "0" + ~~(audio.currentTime % 60);
        }

        if (document.getElementById("start_time").innerHTML === document.getElementById("end_time").innerHTML){
                playing();
        }

}

function load_track(track_dict){
        current_song = track_dict["song_id"];
        audio_source.src = current_song;
        audio.load();
        console.log(current_song);
        now_playing.innerHTML = track_dict["song-name"];
        artist_now_playing.innerHTML = track_dict["artist-name"];
        console.log(track_dict["album"]);
        current_album_cover.src = album_covers[track_dict["album"]];
        document.getElementById("end_time").innerHTML = track_dict["length"];
        document.getElementById("start_time").innerHTML = "0:00";
        current_album_cover.style.visibility = "";

}

song_container = document.getElementById("song0")
songs_list = document.getElementById("songs_list")


//loads songs
for(var i = 1; i < songs.length; i++){
        // for(var j = 0; j < i; )
        // console.log("time around: " + i)
        new_song_container = song_container.cloneNode(true)
        // new_song_container.id = songs[i]["song_id"]
        console.log(new_song_container.id)
        songs_list.appendChild(new_song_container)
        // console.log(songs[i]['song-name'])
        // console.log(songs[i]['length'])
        // console.log(songs[i]['artist-name'])
        // console.log(songs[i]['album'])
        // console.log(album_covers[songs[i]["album"]])
        new_song_container.getElementsByClassName("song_title")[0].innerHTML = songs[i]["song-name"]
        new_song_container.getElementsByClassName("artist")[0].innerHTML = songs[i]["artist-name"]
        new_song_container.getElementsByClassName("duration_circle")[0].innerHTML = "<h3>" + songs[i]["length"] + "</h3"
        new_song_container.getElementsByClassName("placeholder_art")[0].src = album_covers[songs[i]["album"]]
        //new_song_container.addEventListener("click", function(){ load_track(new_song_container.id); });

        // songs[i]["album"]
        // console.log(typeof new_song_container)
}


// go back and add info to the first song card
song_container.getElementsByClassName("song_title")[0].innerHTML = songs[0]["song-name"]
song_container.getElementsByClassName("artist")[0].innerHTML = songs[0]["artist-name"]
song_container.getElementsByClassName("duration_circle")[0].innerHTML = "<h3>" + songs[0]["length"] + "</h3"

all_song_buttons = document.getElementById("songs_list").querySelectorAll("button")
// stores all buttons from songslist container only
all_song_buttons.forEach(function(button, i){
        button.addEventListener("click", function(){
                load_track(songs[i]);
                stop_playing();
        });
});

document.getElementById("play_button").addEventListener("click", playing);


function search(){
        input = document.getElementById("query");
        input = input.value.toUpperCase();
        console.log("input: ",input)

        all_song_buttons.forEach(function(button,i){
                if (button.getElementsByClassName("song_title")[0].innerHTML.toUpperCase().indexOf(input) > -1 || button.getElementsByClassName("artist")[0].innerHTML.toUpperCase().indexOf(input) > -1) {
                        button.style.display = "";
                        console.log("this works")
                } else {
                        button.style.display = "none";
                }

                // if (button.getElementsByClassName("artist")[0].innerHTML.toUpperCase().indexOf(input) > -1) {
                //         button.style.display = "";
                //         console.log("this works")
                // } else {
                //         button.style.display = "none";
                // }
        });

}

function progress_bar(){
        start_time = document.getElementById("start_time").innerHTML


}
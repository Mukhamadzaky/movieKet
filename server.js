const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./moviekat.db');

db.serialize(() => {
    // 1. Tabel Users
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT,
        fullname TEXT
    )`);

    // 2. Tabel Movies
    db.run(`CREATE TABLE IF NOT EXISTS movies (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        genre TEXT,
        price INTEGER,
        image TEXT,
        backdrop TEXT,
        description TEXT,
        trailer_url TEXT,
        time TEXT
    )`);

    // 3. Tabel Bookings
    db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        movie_id INTEGER,
        seat_index INTEGER,
        username TEXT,
        booking_date TEXT,
        booking_time TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 4. Tabel Reviews
    db.run(`CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        movie_id INTEGER,
        username TEXT,
        rating INTEGER,
        comment TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // SEED DATA (10 Film Updated)
    db.get("SELECT count(*) as count FROM movies", (err, row) => {
        if (row.count === 0) {
            console.log("Mengisi 10 Film Baru...");
            const movies = [
                { 
                    title: "Spider-Man: Beyond Verse", 
                    genre: "Animation, Action", price: 50000, time: "14:30", 
                    image: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/14GEdonVtkDtlVLjT5KYkP28vJg.jpg",
                    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
                    trailer_url: "https://www.youtube.com/embed/shW9i6k8cB0"
                },
                { 
                    title: "Oppenheimer", 
                    genre: "Biography, Drama", price: 55000, time: "17:00", 
                    image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/rLb2cs60836t5waFrmOGS974kQ9.jpg",
                    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
                    trailer_url: "https://www.youtube.com/embed/uYPbbksJxIg"
                },
                { 
                    // UPDATED IMAGE THE WARRIORS
                    title: "The Warriors", 
                    genre: "Action, Crime, Thriller", price: 40000, time: "19:30", 
                    image: "https://i.etsystatic.com/24740584/r/il/76a723/3726114256/il_fullxfull.3726114256_e8b6.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/9ym2s0a5P5s7W3v3v6v3v6v3v6.jpg",
                    description: "A turf battle between New York City street gangs that rages from Coney Island to the Bronx. The Warriors must fight their way back home.",
                    trailer_url: "https://www.youtube.com/embed/4Solid_4N7g"
                },
                { 
                    title: "Avatar: The Way of Water", 
                    genre: "Sci-Fi, Adventure", price: 60000, time: "20:00", 
                    image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
                    description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora.",
                    trailer_url: "https://www.youtube.com/embed/d9MyqFCDqUE"
                },
                {
                    title: "Dune: Part Two",
                    genre: "Sci-Fi, Adventure", price: 55000, time: "16:00",
                    image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
                    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
                    trailer_url: "https://www.youtube.com/embed/Way9Dexny3w"
                },
                {
                    title: "The Super Mario Bros",
                    genre: "Animation, Family", price: 45000, time: "13:00",
                    image: "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg",
                    description: "While working underground to fix a water main, Brooklyn plumbers - and brothers - Mario and Luigi are transported down a mysterious pipe.",
                    trailer_url: "https://www.youtube.com/embed/TnGl01FkMMo"
                },
                {
                    title: "Guardians of the Galaxy 3",
                    genre: "Action, Adventure", price: 50000, time: "18:30",
                    image: "https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/5YZbUmjbMa3ClvSW1Wj3D6XGolb.jpg",
                    description: "Peter Quill, still reeling from the loss of Gamora, must rally his team around him to defend the universe along with protecting one of their own.",
                    trailer_url: "https://www.youtube.com/embed/u3V5KDHRQvk"
                },
                {
                    title: "John Wick: Chapter 4",
                    genre: "Action, Thriller", price: 55000, time: "21:15",
                    image: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/h8gHn0OzSb84915hEATPo9646xH.jpg",
                    description: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table.",
                    trailer_url: "https://www.youtube.com/embed/qEVUtrk8_B4"
                },
                {
                    title: "Top Gun: Maverick",
                    genre: "Action, Drama", price: 50000, time: "15:45",
                    image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg",
                    description: "After more than thirty years of service as one of the Navy's top aviators, Pete Mitchell finds himself training a detachment of Top Gun graduates.",
                    trailer_url: "https://www.youtube.com/embed/giXco2jaZ_4"
                },
                {
                    title: "Mission: Impossible - Dead Reckoning",
                    genre: "Action, Adventure", price: 55000, time: "22:00",
                    image: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
                    backdrop: "https://image.tmdb.org/t/p/original/628Dep6Qe3q3DkP29nFZ.jpg",
                    description: "Ethan Hunt and his IMF team must track down a dangerous new weapon before it falls into the wrong hands.",
                    trailer_url: "https://www.youtube.com/embed/avz06PDqDbM"
                }
            ];
            const stmt = db.prepare("INSERT INTO movies (title, genre, price, time, image, backdrop, description, trailer_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
            movies.forEach(m => stmt.run(m.title, m.genre, m.price, m.time, m.image, m.backdrop, m.description, m.trailer_url));
            stmt.finalize();
            console.log("Database 10 Film Siap!");
        }
    });
});

// --- API ROUTES ---

app.post('/api/register', (req, res) => {
    const { username, password, fullname } = req.body;
    db.run("INSERT INTO users (username, password, fullname) VALUES (?, ?, ?)", [username, password, fullname], function(err) {
        if(err) return res.status(400).json({success: false, message: "Username sudah dipakai"});
        res.json({success: true, message: "Akun berhasil dibuat!"});
    });
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.get("SELECT * FROM users WHERE username = ? AND password = ?", [username, password], (err, row) => {
        if(row) res.json({success: true, user: row});
        else res.status(401).json({success: false, message: "Username/Password salah"});
    });
});

app.get('/api/movies', (req, res) => {
    db.all("SELECT * FROM movies", [], (err, rows) => {
        if(err) return res.status(500).json({error: err.message});
        res.json(rows);
    });
});

app.post('/api/seats', (req, res) => {
    const { movie_id, date } = req.body;
    db.all("SELECT seat_index FROM bookings WHERE movie_id = ? AND booking_date = ?", [movie_id, date], (err, rows) => {
        res.json(rows.map(r => r.seat_index));
    });
});

app.post('/api/book', (req, res) => {
    const { movie_id, seats, username, date, time } = req.body;
    const stmt = db.prepare("INSERT INTO bookings (movie_id, seat_index, username, booking_date, booking_time) VALUES (?, ?, ?, ?, ?)");
    seats.forEach(seat => stmt.run(movie_id, seat, username, date, time));
    stmt.finalize();
    res.json({success: true});
});

app.get('/api/reviews/:movieId', (req, res) => {
    const { movieId } = req.params;
    db.all("SELECT * FROM reviews WHERE movie_id = ? ORDER BY created_at DESC", [movieId], (err, rows) => {
        if(err) return res.status(500).json({error: err.message});
        res.json(rows);
    });
});

app.post('/api/reviews', (req, res) => {
    const { movie_id, username, rating, comment } = req.body;
    if(!username) return res.status(401).json({success: false, message: "Harus login dulu!"});
    
    const stmt = db.prepare("INSERT INTO reviews (movie_id, username, rating, comment) VALUES (?, ?, ?, ?)");
    stmt.run(movie_id, username, rating, comment, function(err) {
        if(err) return res.status(500).json({success: false});
        res.json({success: true, message: "Review terkirim!"});
    });
    stmt.finalize();
});

app.listen(PORT, () => {
    console.log(`MovieKat berjalan di http://localhost:${PORT}`);
});
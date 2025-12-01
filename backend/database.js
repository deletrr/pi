const sqlite3 = require('sqlite3').verbose();
const DBSOURCE = "database.sqlite";

const db = new sqlite3.Database(DBSOURCE, (err) => {
    if (err) {
        console.error(err.message);
        throw err;
    } else {
        console.log('Conectado ao banco de dados SQLite.');
        
        db.serialize(() => {
            db.run("PRAGMA foreign_keys = ON");

            db.run(`CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT UNIQUE, password TEXT, team TEXT, points INTEGER DEFAULT 0, avatar TEXT)`);
            
            db.run(`CREATE TABLE IF NOT EXISTS modules (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, image_asset_name TEXT)`);

            db.run(`CREATE TABLE IF NOT EXISTS lessons (
                id INTEGER PRIMARY KEY AUTOINCREMENT, module_id INTEGER, title TEXT, duration TEXT, video_url TEXT, thumbnail_asset_name TEXT, is_completed BOOLEAN DEFAULT 0,
                FOREIGN KEY (module_id) REFERENCES modules (id))`);

            db.run(`CREATE TABLE IF NOT EXISTS exercises (
                id INTEGER PRIMARY KEY AUTOINCREMENT, lesson_id INTEGER, question_text TEXT, options TEXT, correct_option_id INTEGER,
                FOREIGN KEY (lesson_id) REFERENCES lessons (id))`);

            db.run(`CREATE TABLE IF NOT EXISTS user_progress (user_id INTEGER, lesson_id INTEGER, completed BOOLEAN, PRIMARY KEY (user_id, lesson_id))`);

            // Seed
            db.get("SELECT count(*) as count FROM modules", (err, row) => {
                if (!err && row && row.count === 0) {
                    console.log("Populando banco de dados...");
                    const modules = [
                        ['MATEMÁTICA BÁSICA', 'courseFerrari.png'],
                        ['FUNÇÕES', 'courseMercedes.png'],
                        ['ESTATÍSTICA', 'courseMclaren.png'],
                        ['GEOMETRIA', 'courseRedbull.png'],
                        ['LOGARITMO', 'courseAston.png'],
                        ['PROVAS PASSADAS', 'courseTest.png']
                    ];
                    
                    const stmt = db.prepare('INSERT INTO modules (title, image_asset_name) VALUES (?, ?)');
                    modules.forEach(m => stmt.run(m));
                    stmt.finalize();
                    populateLessons();
                }
            });
        });
    }
});

function populateLessons() {
    const lessonsData = [
        { mod: 1, title: '1. Adição e Subtração', time: '10:36', video: 'https://www.youtube.com/watch?v=QhVH0LOJVT8', thumb: 'class1.png' },
        { mod: 1, title: '2. Multiplicação', time: '12:00', video: 'https://www.youtube.com/watch?v=PcRnncVYsWc', thumb: 'class2.png' },
        { mod: 1, title: '3. Divisão', time: '30:27', video: 'https://www.youtube.com/watch?v=MdP0GGXc0YI', thumb: 'class3.png' },
        { mod: 1, title: '4. Expressões Numéricas', time: '28:55', video: 'https://www.youtube.com/watch?v=Rz2tC2-lmps', thumb: 'class4.png' },
        { mod: 1, title: '5. Frações', time: '15:10', video: 'https://www.youtube.com/watch?v=J4iwyzHUh38', thumb: 'class5.png' },
        { mod: 1, title: '6. Radiciação', time: '18:00', video: 'https://www.youtube.com/watch?v=UpfXW-XGwdo', thumb: 'class6.png' },
        { mod: 2, title: '1. O que é Função?', time: '15:00', video: 'https://www.youtube.com/watch?v=QhVH0LOJVT8', thumb: 'class1.png' },
        { mod: 3, title: '1. Média e Mediana', time: '08:00', video: 'https://www.youtube.com/watch?v=QhVH0LOJVT8', thumb: 'class4.png' },
    ];

    const stmtLesson = db.prepare("INSERT INTO lessons (module_id, title, duration, video_url, thumbnail_asset_name) VALUES (?, ?, ?, ?, ?)");
    const stmtExercise = db.prepare("INSERT INTO exercises (lesson_id, question_text, options, correct_option_id) VALUES (?, ?, ?, ?)");

    lessonsData.forEach((l, i) => {
        stmtLesson.run(l.mod, l.title, l.time, l.video, l.thumb);
        
        let q = "Qual a resposta correta?";
        let opts = [{id:1, text:"Opção A"}, {id:2, text:"Opção B"}];
        let correct = 1;

        if(l.title.includes("Adição")) {
            q = "Quanto é 15 + 8?";
            opts = [{id:1, text:"22"}, {id:2, text:"23"}, {id:3, text:"20"}, {id:4, text:"25"}];
            correct = 2;
        } else if(l.title.includes("Multiplicação")) {
            q = "Quanto é 6 x 7?";
            opts = [{id:1, text:"42"}, {id:2, text:"36"}, {id:3, text:"48"}, {id:4, text:"40"}];
            correct = 1;
        } else if(l.title.includes("Divisão")) {
            q = "100 dividido por 4 é?";
            opts = [{id:1, text:"20"}, {id:2, text:"25"}, {id:3, text:"10"}, {id:4, text:"50"}];
            correct = 2;
        }

        stmtExercise.run(i + 1, q, JSON.stringify(opts), correct);
    });

    stmtLesson.finalize();
    stmtExercise.finalize();
}

module.exports = db;
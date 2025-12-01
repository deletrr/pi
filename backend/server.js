const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const db = require("./database.js");

const app = express();
const PORT = 3000;
const SECRET_KEY = "sua_chave_secreta_super_segura"; 

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Middleware de Autenticação
const verifyToken = (req, res, next) => {
    const tokenHeader = req.headers['authorization'];
    if (!tokenHeader) return res.status(403).json({ error: "Token não fornecido." });
    const token = tokenHeader.split(' ')[1]; 
    if (!token) return res.status(403).json({ error: "Token mal formatado." });

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).json({ error: "Token inválido ou expirado." });
        req.userId = decoded.id;
        next();
    });
};

// Rotas de Autenticação
app.post("/auth/register", (req, res) => {
    const { name, email, password } = req.body;
    const encryptedPassword = bcrypt.hashSync(password, 8);
    const sql = "INSERT INTO users (name, email, password, points) VALUES (?, ?, ?, ?)";
    db.run(sql, [name, email, encryptedPassword, 0], function (err) {
        if (err) {
            if (err.message.includes("UNIQUE")) return res.status(400).json({ error: "Email já cadastrado." });
            return res.status(400).json({ error: err.message });
        }
        res.json({ message: "Usuário criado!", id: this.lastID });
    });
});

app.post("/auth/login", (req, res) => {
    const { email, password } = req.body;
    db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
        if (err) return res.status(500).json({ error: "Erro no servidor" });
        if (!user) return res.status(404).json({ error: "Usuário não encontrado." });
        if (!bcrypt.compareSync(password, user.password)) return res.status(401).json({ error: "Senha inválida." });

        const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: 86400 });
        res.status(200).json({ auth: true, token, user: { id: user.id, name: user.name, email: user.email, team: user.team } });
    });
});

// Rotas de Usuário
app.put("/users/team", verifyToken, (req, res) => {
    const { team } = req.body; 
    db.run("UPDATE users SET team = ? WHERE id = ?", [team, req.userId], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Equipe atualizada!", team });
    });
});

app.get("/users/profile", verifyToken, (req, res) => {
    db.get("SELECT id, name, email, team, points, avatar FROM users WHERE id = ?", [req.userId], (err, row) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(row);
    });
});

app.put("/users/profile", verifyToken, (req, res) => {
    const { name, email } = req.body;
    db.run("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, req.userId], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Perfil atualizado!" });
    });
});

app.post("/users/points", verifyToken, (req, res) => {
    const { pointsToAdd } = req.body;
    db.run("UPDATE users SET points = points + ? WHERE id = ?", [pointsToAdd, req.userId], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        db.get("SELECT points FROM users WHERE id = ?", [req.userId], (err, row) => {
            res.json({ message: "Pontos adicionados!", currentPoints: row.points });
        });
    });
});

// Rotas de Conteúdo
app.get("/modules", verifyToken, (req, res) => {
    db.all("SELECT * FROM modules", [], (err, rows) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(rows);
    });
});

app.get("/modules/:id/lessons", verifyToken, (req, res) => {
    const sql = `
        SELECT l.id, l.title, l.duration, l.video_url, l.thumbnail_asset_name, 
        CASE WHEN up.completed = 1 THEN 1 ELSE 0 END as user_completed
        FROM lessons l
        LEFT JOIN user_progress up ON l.id = up.lesson_id AND up.user_id = ?
        WHERE l.module_id = ?`;
    db.all(sql, [req.userId, req.params.id], (err, rows) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(rows.map(r => ({ ...r, completed: !!r.user_completed })));
    });
});

app.get("/lessons/:id/exercises", verifyToken, (req, res) => {
    db.all("SELECT * FROM exercises WHERE lesson_id = ?", [req.params.id], (err, rows) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(rows.map(ex => ({ ...ex, options: JSON.parse(ex.options) })));
    });
});

app.get("/ranking", verifyToken, (req, res) => {
    db.all("SELECT name, points, team, avatar FROM users ORDER BY points DESC LIMIT 10", [], (err, rows) => {
        if (err) return res.status(400).json({ error: err.message });
        res.json(rows.map((row, index) => ({ place: `${index + 1}° Lugar`, ...row })));
    });
});

// --- PONTO CRÍTICO: ISSO MANTÉM O SERVIDOR RODANDO ---
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
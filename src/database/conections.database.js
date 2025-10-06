import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
    user: "admin",
    host: "localhost",
    database: "restapi",
    password: "secret123",
    port: 5432,
});

export default pool;
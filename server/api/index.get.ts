defineEventHandler(async (event) => {
    const db = useDatabase();
    const { rows } = await db.sql`SELECT * FROM todos`;
    console.log(rows);
    return {
        message: rows
    }
    return true
})

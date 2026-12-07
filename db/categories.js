import pool from "./db.js";

async function createCategories(category_name) {
    const query = `
        INSERT INTO categories (category_name)
        VALUES ($1)
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [category_name]);

    return rows[0];
}


async function getAllCategories() {
    const query = `
        SELECT *
        FROM categories
        ORDER BY id;
    `;

    const { rows } = await pool.query(query);

    return rows;
}


async function getCategorydetail(category_id) {
    const query = `
        SELECT *
        FROM categories
        WHERE id = $1;
    `;

    const { rows } = await pool.query(query, [category_id]);

    return rows[0] || null;
}


async function getCategoriesOverview() {
    const query = `
        SELECT
            c.id,
            c.category_name,
            COUNT(i.item_id)::INTEGER AS total_items,
            COALESCE(SUM(i.stock), 0)::INTEGER AS total_stock,
            COALESCE(SUM(i.price * i.stock), 0) AS total_inventory_value
        FROM categories c
        LEFT JOIN items i
            ON c.id = i.category_id
        GROUP BY c.id, c.category_name
        ORDER BY c.id;
    `;

    const { rows } = await pool.query(query);

    return rows;
}


export {
    createCategories,
    getAllCategories,
    getCategorydetail,
    getCategoriesOverview
};
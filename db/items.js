import pool from "./db.js";


async function createItems(item) {
    const { category_id, item_name, price, stock } = item;

    const query = `
        INSERT INTO items (category_id, item_name, price, stock)
        VALUES ($1, $2, $3, $4)
        RETURNING *;
    `;

    const { rows } = await pool.query(query, [
        category_id,
        item_name,
        price,
        stock
    ]);

    return rows[0];
}


async function getAllItems(params = {}) {
    const {
        category_id,
        search,
        sortBy = "item_id",
        order = "ASC",
        limit = 20,
        offset = 0
    } = params;

    const allowedSortColumns = [
        "item_id",
        "item_name",
        "price",
        "stock"
    ];

    const sortColumn = allowedSortColumns.includes(sortBy)
        ? sortBy
        : "item_id";

    const sortOrder = order.toUpperCase() === "DESC"
        ? "DESC"
        : "ASC";

    const conditions = [];
    const values = [];

    if (category_id !== undefined) {
        values.push(category_id);
        conditions.push(`category_id = $${values.length}`);
    }

    if (search) {
        values.push(`%${search}%`);
        conditions.push(`item_name ILIKE $${values.length}`);
    }

    const whereClause = conditions.length
        ? `WHERE ${conditions.join(" AND ")}`
        : "";

    values.push(limit);
    const limitPosition = values.length;

    values.push(offset);
    const offsetPosition = values.length;

    const query = `
        SELECT
            i.item_id,
            i.item_name,
            i.price,
            i.stock,
            c.id AS category_id,
            c.category_name
        FROM items i
        JOIN categories c
            ON i.category_id = c.id
        ${whereClause}
        ORDER BY ${sortColumn} ${sortOrder}
        LIMIT $${limitPosition}
        OFFSET $${offsetPosition};
    `;

    const { rows } = await pool.query(query, values);

    return rows;
}


async function getItemdetail(item_id) {
    const query = `
        SELECT
            i.item_id,
            i.item_name,
            i.price,
            i.stock,
            c.id AS category_id,
            c.category_name
        FROM items i
        JOIN categories c
            ON i.category_id = c.id
        WHERE i.item_id = $1;
    `;

    const { rows } = await pool.query(query, [item_id]);

    return rows[0] || null;
}


async function getAllItemOverview() {

    const [
        totalItems,
        itemsPerCategory,
        unavailableItems,
        categoryWithMostItems,
        mostExpensiveItems,
        leastExpensiveItems
    ] = await Promise.all([

        // Total number of items
        pool.query(`
            SELECT COUNT(*)::INTEGER AS total_items
            FROM items;
        `),

        // Total items in each category
        pool.query(`
            SELECT
                c.id AS category_id,
                c.category_name,
                COUNT(i.item_id)::INTEGER AS total_items
            FROM categories c
            LEFT JOIN items i
                ON c.id = i.category_id
            GROUP BY c.id, c.category_name
            ORDER BY total_items DESC;
        `),

        // Items that are out of stock
        pool.query(`
            SELECT
                i.item_id,
                i.item_name,
                i.price,
                i.stock,
                c.category_name
            FROM items i
            JOIN categories c
                ON i.category_id = c.id
            WHERE i.stock = 0;
        `),

        // Category with the most items
        pool.query(`
            WITH category_counts AS (
                SELECT
                    c.id,
                    c.category_name,
                    COUNT(i.item_id) AS total_items
                FROM categories c
                LEFT JOIN items i
                    ON c.id = i.category_id
                GROUP BY c.id, c.category_name
            )
            SELECT *
            FROM category_counts
            WHERE total_items = (
                SELECT MAX(total_items)
                FROM category_counts
            );
        `),

        // Most expensive items
        pool.query(`
            SELECT
                i.item_id,
                i.item_name,
                i.price,
                c.category_name
            FROM items i
            JOIN categories c
                ON i.category_id = c.id
            WHERE i.price = (
                SELECT MAX(price)
                FROM items
            );
        `),

        // Least expensive items
        pool.query(`
            SELECT
                i.item_id,
                i.item_name,
                i.price,
                c.category_name
            FROM items i
            JOIN categories c
                ON i.category_id = c.id
            WHERE i.price = (
                SELECT MIN(price)
                FROM items
            );
        `)

    ]);

    return {
        totalItems: totalItems.rows[0],
        itemsPerCategory: itemsPerCategory.rows,
        unavailableItems: unavailableItems.rows,
        categoryWithMostItems: categoryWithMostItems.rows,
        mostExpensiveItems: mostExpensiveItems.rows,
        leastExpensiveItems: leastExpensiveItems.rows
    };
}


export {
    createItems,
    getAllItems,
    getItemdetail,
    getAllItemOverview
}
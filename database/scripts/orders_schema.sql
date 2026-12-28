CREATE TABLE IF NOT EXISTS orders (
    order_id             INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id          INTEGER NOT NULL,
    order_number         TEXT    NOT NULL UNIQUE,
    order_date           TEXT    NOT NULL DEFAULT (datetime('now')),
    order_status         TEXT    NOT NULL DEFAULT 'pending'
                         CHECK (order_status IN ('pending', 'paid', 'shipped', 'delivered', 'cancelled')),
    total_amount         REAL    NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
    shipping_address_id  INTEGER,

    FOREIGN KEY (customer_id)         REFERENCES customer (customer_id)         ON DELETE RESTRICT,
    FOREIGN KEY (shipping_address_id) REFERENCES customer_address (address_id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders (customer_id);

CREATE TABLE IF NOT EXISTS order_item (
    order_item_id  INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id       INTEGER NOT NULL,
    product_id     INTEGER NOT NULL,
    quantity       INTEGER NOT NULL CHECK (quantity > 0),
    unit_price     REAL    NOT NULL CHECK (unit_price >= 0),
    sub_total      REAL    GENERATED ALWAYS AS (quantity * unit_price) STORED,
    created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at     TEXT    NOT NULL DEFAULT (datetime('now')),

    FOREIGN KEY (order_id)   REFERENCES orders (order_id)     ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES product (product_id) ON DELETE RESTRICT,
    UNIQUE (order_id, product_id)
);

-- 3 orders
INSERT INTO orders (order_id, customer_id, order_number, order_status, total_amount, shipping_address_id)
VALUES
    (1, 1, 'ORD-0001', 'delivered', 40.00, 1),      -- Emma, ships to her home address
    (2, 2, 'ORD-0002', 'shipped',   60.00, 3),      -- Liam, ships to his home address
    (3, 3, 'ORD-0003', 'pending',   70.00, NULL);   -- Sofia, has no address yet

-- 2 items per order (sub_total is calculated automatically)
INSERT INTO order_item (order_item_id, order_id, product_id, quantity, unit_price)
VALUES
    (1, 1, 1, 2, 10.00),   -- Order 1: 2 × Dog Chew Toy      = 20
    (2, 1, 3, 1, 20.00),   -- Order 1: 1 × Puppy Food 5kg    = 20   → total 40
    (3, 2, 2, 1, 30.00),   -- Order 2: 1 × Cat Scratch Post  = 30
    (4, 2, 1, 3, 10.00),   -- Order 2: 3 × Dog Chew Toy      = 30   → total 60
    (5, 3, 3, 2, 20.00),   -- Order 3: 2 × Puppy Food 5kg    = 40
    (6, 3, 2, 1, 30.00);   -- Order 3: 1 × Cat Scratch Post  = 30   → total 70
    

CREATE INDEX IF NOT EXISTS idx_order_item_product_id ON order_item (product_id);

UPDATE orders
SET total_amount = (SELECT COALESCE(SUM(sub_total), 0)
                    FROM order_item
                    WHERE order_item.order_id = orders.order_id);

-- for given order number give order number, total price -- 

SELECT o.order_number, SUM(oi.sub_total) as order_total
FROM orders as o 
JOIN order_item as oi 
ON o.order_id = oi.order_id
GROUP BY(o.order_number)

-- second way to do it -- 

SELECT o.order_number, o.total_amount
FROM orders as o

-- for given order number want the list of items in the order --
-- order id, order number, product id, product name, product quantity -- 

SELECT o.order_id, o.order_number,  oi.product_id, p.product_name, oi.quantity 
FROM orders as o 
JOIN order_item as oi 
ON oi.order_id = o.order_id
JOIN product as p 
ON p.product_id = oi.product_id

WHERE(o.order_number = "ORD-0001")

-- avg price of each order --

SELECT o.order_number, o.total_amount, 
	SUM(oi.quantity) as total_quantities, 
	ROUND(o.total_amount / SUM(oi.quantity), 2) as order_average
FROM orders as o 
JOIN order_item as oi 
ON o.order_id = oi.order_id
GROUP BY(o.order_number)



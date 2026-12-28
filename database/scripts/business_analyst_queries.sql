SELECT COUNT(*) FROM customer
SELECT COUNT(*) FROM customer_profile 
SELECT COUNT(*) FROM customer_address 
SELECT COUNT(*) FROM product
SELECT COUNT(*) FROM category 
SELECT COUNT(*) FROM product_category 
SELECT COUNT(*) FROM orders
SELECT COUNT(*) FROM order_item

-- find customer with name starting with a
SELECT * FROM customer c 
WHERE c.first_name LIKE("A%")

-- find count of customers without phone number
SELECT COUNT(c.customer_id) FROM customer c 
WHERE c.phone_number is NULL

-- distinct address types
SELECT DISTINCT ca.address_type FROM customer_address ca 

-- find customer with name starting with a or s 
SELECT * FROM customer c 
WHERE c.first_name LIKE("A%") or c.first_name LIKE("S%")

-- find adresses in Austin
SELECT * FROM customer_address ca 
WHERE ca.city = "Austin"

-- how many products in each category
SELECT c.category_name, COUNT(pc.product_id) as product_count
FROM category c LEFT JOIN product_category pc 
ON c.category_id = pc.category_id
GROUP BY c.category_name 

-- products with categories > 1
SELECT p.product_name, COUNT(pc.category_id) as num_of_categories_for_product
FROM product p JOIN product_category pc 
ON p.product_id = pc.product_id
GROUP BY p.product_name
HAVING num_of_categories_for_product > 1

-- list all the orders that have more than one product
SELECT o.order_id, COUNT(oi.product_id) as num_of_products_in_order
FROM orders o JOIN order_item oi 
ON o.order_id = oi.order_id
GROUP BY oi.order_id
HAVING num_of_products_in_order > 1

-- customer names who placed the orders that have more than one product
SELECT c.first_name, o.order_id, COUNT(oi.product_id) as num_of_products_in_order
FROM orders o JOIN order_item oi 
ON o.order_id = oi.order_id
JOIN customer c ON c.customer_id = o.customer_id
GROUP BY oi.order_id
HAVING num_of_products_in_order > 1

-- product name, category name, price
SELECT c.category_name, p.product_name, p.price
FROM product p JOIN product_category pc 
ON p.product_id = pc.product_id
JOIN category c ON pc.category_id = c.category_id
GROUP BY p.product_name
ORDER BY c.category_name, p.price 

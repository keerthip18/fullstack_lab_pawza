-- average price of all products --

SELECT AVG(p.price)
FROM product as p 

-- count of products --

SELECT COUNT(p.product_id)
FROM product as p

-- total price of all the products --

SELECT SUM(p.price)
FROM product as p

-- category of the products --

SELECT p.product_id, p.product_name, c.category_name
FROM product as p
JOIN product_category as pc
ON pc.product_id = p.product_id
JOIN category as c 
ON c.category_id = pc.category_id

-- total number of products in each category --

SELECT c.category_name, COUNT(pc.category_id) as number_of_products
FROM category as c 
JOIN product_category as pc 
ON c.category_id = pc.category_id
GROUP BY(c.category_name)

-- total number of categories for each product --

SELECT p.product_name, COUNT(pc.category_id) as number_of_categories
FROM product as p
JOIN product_category as pc 
ON pc.product_id  = p.product_id 
JOIN category as c 
ON c.category_id = pc.category_id
GROUP BY(p.product_name)

-- average price for each category that are greater than 10 --

SELECT c.category_name, AVG(p.price) as average_price 
FROM category as c 
JOIN product_category as pc 
ON c.category_id = pc.category_id
JOIN product as p
ON p.product_id = pc.product_id
GROUP BY(c.category_name) 
HAVING (average_price > 10)



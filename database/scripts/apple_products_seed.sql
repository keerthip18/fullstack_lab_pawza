-- Apple store practice data. This DELETES all existing rows, then inserts new ones.
-- Prices: US list prices (late 2026) rounded to the nearest 100, with a minimum of 100.
-- Some storage, memory and cellular upgrade prices and some colours are estimates.

PRAGMA foreign_keys = ON;
BEGIN TRANSACTION;

-- 1. Clear tables, children before parents
DELETE FROM order_item;
DELETE FROM orders;
DELETE FROM product_category;
DELETE FROM product;
DELETE FROM category;
DELETE FROM customer_address;
DELETE FROM customer_profile;
DELETE FROM customer;
DELETE FROM sqlite_sequence;  -- restart AUTOINCREMENT ids

-- 2. Customers
INSERT INTO customer (customer_id, is_active, first_name, last_name, email, phone_number)
VALUES
    (1, 1, 'Emma', 'Wilson', 'emma.wilson@example.com', '+1-555-0101'),
    (2, 1, 'Liam', 'Brown', 'liam.brown@example.com', '+1-555-0102'),
    (3, 1, 'Sofia', 'Garcia', 'sofia.garcia@example.com', '+1-555-0103'),
    (4, 1, 'Noah', 'Johnson', 'noah.johnson@example.com', NULL),
    (5, 1, 'Aisha', 'Khan', 'aisha.khan@example.com', '+1-555-0105'),
    (6, 1, 'Kenji', 'Tanaka', 'kenji.tanaka@example.com', '+1-555-0106'),
    (7, 1, 'Priya', 'Sharma', 'priya.sharma@example.com', '+1-555-0107'),
    (8, 1, 'Lucas', 'Martin', 'lucas.martin@example.com', '+1-555-0108'),
    (9, 1, 'Chloe', 'Dubois', 'chloe.dubois@example.com', NULL),
    (10, 1, 'Mateo', 'Lopez', 'mateo.lopez@example.com', '+1-555-0110'),
    (11, 1, 'Grace', 'Lee', 'grace.lee@example.com', '+1-555-0111'),
    (12, 0, 'Oliver', 'Smith', 'oliver.smith@example.com', '+1-555-0112');

INSERT INTO customer_profile (customer_id, date_of_birth, preferences)
VALUES
    (1, '1992-03-14', '{"hobbies": ["yoga"], "newsletter": true}'),
    (2, '1988-07-22', '{"hobbies": ["cycling"], "newsletter": false}'),
    (3, '1995-11-02', '{"hobbies": ["painting"], "newsletter": true}'),
    (4, '2001-01-30', '{"hobbies": ["gaming"], "newsletter": false}'),
    (5, '1990-05-18', '{"hobbies": ["photography"], "newsletter": true}'),
    (6, '1985-09-09', '{"hobbies": ["music"], "newsletter": false}'),
    (7, '1998-12-25', '{"hobbies": ["coding"], "newsletter": true}'),
    (8, '1979-04-03', '{"hobbies": ["running"], "newsletter": false}'),
    (9, NULL, '{"hobbies": ["travel"], "newsletter": true}'),
    (10, '1993-08-16', '{"hobbies": ["cooking"], "newsletter": false}');

INSERT INTO customer_address (address_id, customer_id, address_type, address_line1, address_line2, city, state, postal_code, country)
VALUES
    (1, 1, 'home', '12 Oak Street', 'Apt 4B', 'Austin', 'TX', '78701', 'USA'),
    (2, 1, 'billing', 'PO Box 455', NULL, 'Austin', 'TX', '78702', 'USA'),
    (3, 2, 'home', '88 Maple Avenue', NULL, 'Seattle', 'WA', '98101', 'USA'),
    (4, 3, 'home', '5 Sunset Road', NULL, 'Los Angeles', 'CA', '90001', 'USA'),
    (5, 4, 'home', '31 Pine Lane', NULL, 'Denver', 'CO', '80202', 'USA'),
    (6, 5, 'home', '9 River Street', 'Unit 2', 'Chicago', 'IL', '60601', 'USA'),
    (7, 5, 'shipping', '400 Office Park', 'Floor 3', 'Chicago', 'IL', '60606', 'USA'),
    (8, 6, 'home', '77 Bay Street', NULL, 'San Francisco', 'CA', '94105', 'USA'),
    (9, 7, 'home', '14 College Road', NULL, 'Boston', 'MA', '02108', 'USA'),
    (10, 8, 'home', '250 Lake Drive', NULL, 'Miami', 'FL', '33101', 'USA'),
    (11, 9, 'home', '63 Elm Street', NULL, 'New York', 'NY', '10001', 'USA'),
    (12, 10, 'home', '18 Desert Way', NULL, 'Phoenix', 'AZ', '85001', 'USA');

-- 3. Categories
INSERT INTO category (category_id, category_name, description)
VALUES
    (1, 'iPhone', 'All iPhone models'),
    (2, 'iPad', 'All iPad models'),
    (3, 'Mac', 'All Mac computers'),
    (4, 'Apple Watch', 'All Apple Watch models'),
    (5, 'Audio', 'AirPods and HomePod speakers'),
    (6, 'TV and Home', 'Apple TV, HomePod and HomeView'),
    (7, 'Vision', 'Apple Vision Pro'),
    (8, 'Displays', 'Desktop displays'),
    (9, 'Accessories', 'Keyboards, mice, pencils and AirTag'),
    (10, 'Laptops', 'Portable Macs'),
    (11, 'Desktops', 'Desktop Macs'),
    (12, 'Wearables', 'Watch, AirPods and Vision Pro'),
    (13, 'Gift Cards', 'No products yet, useful for LEFT JOIN practice');

-- 4. Products: one row per model, size, storage, connectivity and colour
INSERT INTO product (product_id, product_name, description, sku, price)
VALUES
    -- iPhone Duo
    (1, 'iPhone Duo 256GB Night Sky', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-256GB-NIGSKY', 2000),
    (2, 'iPhone Duo 256GB Star White', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-256GB-STAWHI', 2000),
    (3, 'iPhone Duo 512GB Night Sky', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-512GB-NIGSKY', 2200),
    (4, 'iPhone Duo 512GB Star White', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-512GB-STAWHI', 2200),
    (5, 'iPhone Duo 1TB Night Sky', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-1TB-NIGSKY', 2600),
    (6, 'iPhone Duo 1TB Star White', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-1TB-STAWHI', 2600),
    (7, 'iPhone Duo 2TB Night Sky', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-2TB-NIGSKY', 3200),
    (8, 'iPhone Duo 2TB Star White', 'Foldable iPhone, 7.6-inch inner display', 'IPH-DUO-2TB-STAWHI', 3200),
    -- iPhone 18 Pro
    (9, 'iPhone 18 Pro 256GB Silver', '6.3-inch display', 'IPH-18PRO-256GB-SIL', 1200),
    (10, 'iPhone 18 Pro 256GB Black', '6.3-inch display', 'IPH-18PRO-256GB-BLA', 1200),
    (11, 'iPhone 18 Pro 256GB Glacier', '6.3-inch display', 'IPH-18PRO-256GB-GLA', 1200),
    (12, 'iPhone 18 Pro 256GB Burgundy', '6.3-inch display', 'IPH-18PRO-256GB-BUR', 1200),
    (13, 'iPhone 18 Pro 512GB Silver', '6.3-inch display', 'IPH-18PRO-512GB-SIL', 1400),
    (14, 'iPhone 18 Pro 512GB Black', '6.3-inch display', 'IPH-18PRO-512GB-BLA', 1400),
    (15, 'iPhone 18 Pro 512GB Glacier', '6.3-inch display', 'IPH-18PRO-512GB-GLA', 1400),
    (16, 'iPhone 18 Pro 512GB Burgundy', '6.3-inch display', 'IPH-18PRO-512GB-BUR', 1400),
    (17, 'iPhone 18 Pro 1TB Silver', '6.3-inch display', 'IPH-18PRO-1TB-SIL', 1800),
    (18, 'iPhone 18 Pro 1TB Black', '6.3-inch display', 'IPH-18PRO-1TB-BLA', 1800),
    (19, 'iPhone 18 Pro 1TB Glacier', '6.3-inch display', 'IPH-18PRO-1TB-GLA', 1800),
    (20, 'iPhone 18 Pro 1TB Burgundy', '6.3-inch display', 'IPH-18PRO-1TB-BUR', 1800),
    (21, 'iPhone 18 Pro 2TB Silver', '6.3-inch display', 'IPH-18PRO-2TB-SIL', 2400),
    (22, 'iPhone 18 Pro 2TB Black', '6.3-inch display', 'IPH-18PRO-2TB-BLA', 2400),
    (23, 'iPhone 18 Pro 2TB Glacier', '6.3-inch display', 'IPH-18PRO-2TB-GLA', 2400),
    (24, 'iPhone 18 Pro 2TB Burgundy', '6.3-inch display', 'IPH-18PRO-2TB-BUR', 2400),
    -- iPhone 18 Pro Max
    (25, 'iPhone 18 Pro Max 256GB Silver', '6.9-inch display', 'IPH-18PMAX-256GB-SIL', 1300),
    (26, 'iPhone 18 Pro Max 256GB Black', '6.9-inch display', 'IPH-18PMAX-256GB-BLA', 1300),
    (27, 'iPhone 18 Pro Max 256GB Glacier', '6.9-inch display', 'IPH-18PMAX-256GB-GLA', 1300),
    (28, 'iPhone 18 Pro Max 256GB Burgundy', '6.9-inch display', 'IPH-18PMAX-256GB-BUR', 1300),
    (29, 'iPhone 18 Pro Max 512GB Silver', '6.9-inch display', 'IPH-18PMAX-512GB-SIL', 1500),
    (30, 'iPhone 18 Pro Max 512GB Black', '6.9-inch display', 'IPH-18PMAX-512GB-BLA', 1500),
    (31, 'iPhone 18 Pro Max 512GB Glacier', '6.9-inch display', 'IPH-18PMAX-512GB-GLA', 1500),
    (32, 'iPhone 18 Pro Max 512GB Burgundy', '6.9-inch display', 'IPH-18PMAX-512GB-BUR', 1500),
    (33, 'iPhone 18 Pro Max 1TB Silver', '6.9-inch display', 'IPH-18PMAX-1TB-SIL', 1900),
    (34, 'iPhone 18 Pro Max 1TB Black', '6.9-inch display', 'IPH-18PMAX-1TB-BLA', 1900),
    (35, 'iPhone 18 Pro Max 1TB Glacier', '6.9-inch display', 'IPH-18PMAX-1TB-GLA', 1900),
    (36, 'iPhone 18 Pro Max 1TB Burgundy', '6.9-inch display', 'IPH-18PMAX-1TB-BUR', 1900),
    (37, 'iPhone 18 Pro Max 2TB Silver', '6.9-inch display', 'IPH-18PMAX-2TB-SIL', 2500),
    (38, 'iPhone 18 Pro Max 2TB Black', '6.9-inch display', 'IPH-18PMAX-2TB-BLA', 2500),
    (39, 'iPhone 18 Pro Max 2TB Glacier', '6.9-inch display', 'IPH-18PMAX-2TB-GLA', 2500),
    (40, 'iPhone 18 Pro Max 2TB Burgundy', '6.9-inch display', 'IPH-18PMAX-2TB-BUR', 2500),
    -- iPhone Air
    (41, 'iPhone Air 256GB Sky Blue', '6.5-inch display, ultra thin', 'IPH-AIR-256GB-SKYBLU', 1100),
    (42, 'iPhone Air 256GB Light Gold', '6.5-inch display, ultra thin', 'IPH-AIR-256GB-LIGGOL', 1100),
    (43, 'iPhone Air 256GB Cloud White', '6.5-inch display, ultra thin', 'IPH-AIR-256GB-CLOWHI', 1100),
    (44, 'iPhone Air 256GB Space Black', '6.5-inch display, ultra thin', 'IPH-AIR-256GB-SPABLA', 1100),
    (45, 'iPhone Air 512GB Sky Blue', '6.5-inch display, ultra thin', 'IPH-AIR-512GB-SKYBLU', 1300),
    (46, 'iPhone Air 512GB Light Gold', '6.5-inch display, ultra thin', 'IPH-AIR-512GB-LIGGOL', 1300),
    (47, 'iPhone Air 512GB Cloud White', '6.5-inch display, ultra thin', 'IPH-AIR-512GB-CLOWHI', 1300),
    (48, 'iPhone Air 512GB Space Black', '6.5-inch display, ultra thin', 'IPH-AIR-512GB-SPABLA', 1300),
    (49, 'iPhone Air 1TB Sky Blue', '6.5-inch display, ultra thin', 'IPH-AIR-1TB-SKYBLU', 1700),
    (50, 'iPhone Air 1TB Light Gold', '6.5-inch display, ultra thin', 'IPH-AIR-1TB-LIGGOL', 1700),
    (51, 'iPhone Air 1TB Cloud White', '6.5-inch display, ultra thin', 'IPH-AIR-1TB-CLOWHI', 1700),
    (52, 'iPhone Air 1TB Space Black', '6.5-inch display, ultra thin', 'IPH-AIR-1TB-SPABLA', 1700),
    -- iPhone 17
    (53, 'iPhone 17 256GB Mist Blue', '6.3-inch display', 'IPH-17-256GB-MISBLU', 900),
    (54, 'iPhone 17 256GB Lavender', '6.3-inch display', 'IPH-17-256GB-LAV', 900),
    (55, 'iPhone 17 256GB Black', '6.3-inch display', 'IPH-17-256GB-BLA', 900),
    (56, 'iPhone 17 256GB White', '6.3-inch display', 'IPH-17-256GB-WHI', 900),
    (57, 'iPhone 17 256GB Sage', '6.3-inch display', 'IPH-17-256GB-SAG', 900),
    (58, 'iPhone 17 512GB Mist Blue', '6.3-inch display', 'IPH-17-512GB-MISBLU', 1100),
    (59, 'iPhone 17 512GB Lavender', '6.3-inch display', 'IPH-17-512GB-LAV', 1100),
    (60, 'iPhone 17 512GB Black', '6.3-inch display', 'IPH-17-512GB-BLA', 1100),
    (61, 'iPhone 17 512GB White', '6.3-inch display', 'IPH-17-512GB-WHI', 1100),
    (62, 'iPhone 17 512GB Sage', '6.3-inch display', 'IPH-17-512GB-SAG', 1100),
    -- iPhone 17e
    (63, 'iPhone 17e 256GB Soft Pink', '6.1-inch display', 'IPH-17E-256GB-SOFPIN', 700),
    (64, 'iPhone 17e 256GB White', '6.1-inch display', 'IPH-17E-256GB-WHI', 700),
    (65, 'iPhone 17e 256GB Black', '6.1-inch display', 'IPH-17E-256GB-BLA', 700),
    (66, 'iPhone 17e 512GB Soft Pink', '6.1-inch display', 'IPH-17E-512GB-SOFPIN', 900),
    (67, 'iPhone 17e 512GB White', '6.1-inch display', 'IPH-17E-512GB-WHI', 900),
    (68, 'iPhone 17e 512GB Black', '6.1-inch display', 'IPH-17E-512GB-BLA', 900),
    -- iPad Pro
    (69, 'iPad Pro 11-inch 256GB Wi-Fi Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-256GB-WIFI-SPABLA', 1200),
    (70, 'iPad Pro 11-inch 256GB Wi-Fi Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-256GB-WIFI-SIL', 1200),
    (71, 'iPad Pro 11-inch 256GB Wi-Fi + Cellular Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-256GB-CELL-SPABLA', 1400),
    (72, 'iPad Pro 11-inch 256GB Wi-Fi + Cellular Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-256GB-CELL-SIL', 1400),
    (73, 'iPad Pro 11-inch 512GB Wi-Fi Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-512GB-WIFI-SPABLA', 1400),
    (74, 'iPad Pro 11-inch 512GB Wi-Fi Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-512GB-WIFI-SIL', 1400),
    (75, 'iPad Pro 11-inch 512GB Wi-Fi + Cellular Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-512GB-CELL-SPABLA', 1600),
    (76, 'iPad Pro 11-inch 512GB Wi-Fi + Cellular Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-512GB-CELL-SIL', 1600),
    (77, 'iPad Pro 11-inch 1TB Wi-Fi Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-1TB-WIFI-SPABLA', 1800),
    (78, 'iPad Pro 11-inch 1TB Wi-Fi Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-1TB-WIFI-SIL', 1800),
    (79, 'iPad Pro 11-inch 1TB Wi-Fi + Cellular Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-1TB-CELL-SPABLA', 2000),
    (80, 'iPad Pro 11-inch 1TB Wi-Fi + Cellular Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-1TB-CELL-SIL', 2000),
    (81, 'iPad Pro 11-inch 2TB Wi-Fi Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-2TB-WIFI-SPABLA', 2200),
    (82, 'iPad Pro 11-inch 2TB Wi-Fi Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-2TB-WIFI-SIL', 2200),
    (83, 'iPad Pro 11-inch 2TB Wi-Fi + Cellular Space Black', 'M5 chip, 11-inch display', 'IPAD-PRO11-2TB-CELL-SPABLA', 2400),
    (84, 'iPad Pro 11-inch 2TB Wi-Fi + Cellular Silver', 'M5 chip, 11-inch display', 'IPAD-PRO11-2TB-CELL-SIL', 2400),
    (85, 'iPad Pro 13-inch 256GB Wi-Fi Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-256GB-WIFI-SPABLA', 1500),
    (86, 'iPad Pro 13-inch 256GB Wi-Fi Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-256GB-WIFI-SIL', 1500),
    (87, 'iPad Pro 13-inch 256GB Wi-Fi + Cellular Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-256GB-CELL-SPABLA', 1700),
    (88, 'iPad Pro 13-inch 256GB Wi-Fi + Cellular Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-256GB-CELL-SIL', 1700),
    (89, 'iPad Pro 13-inch 512GB Wi-Fi Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-512GB-WIFI-SPABLA', 1700),
    (90, 'iPad Pro 13-inch 512GB Wi-Fi Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-512GB-WIFI-SIL', 1700),
    (91, 'iPad Pro 13-inch 512GB Wi-Fi + Cellular Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-512GB-CELL-SPABLA', 1900),
    (92, 'iPad Pro 13-inch 512GB Wi-Fi + Cellular Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-512GB-CELL-SIL', 1900),
    (93, 'iPad Pro 13-inch 1TB Wi-Fi Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-1TB-WIFI-SPABLA', 2100),
    (94, 'iPad Pro 13-inch 1TB Wi-Fi Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-1TB-WIFI-SIL', 2100),
    (95, 'iPad Pro 13-inch 1TB Wi-Fi + Cellular Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-1TB-CELL-SPABLA', 2300),
    (96, 'iPad Pro 13-inch 1TB Wi-Fi + Cellular Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-1TB-CELL-SIL', 2300),
    (97, 'iPad Pro 13-inch 2TB Wi-Fi Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-2TB-WIFI-SPABLA', 2500),
    (98, 'iPad Pro 13-inch 2TB Wi-Fi Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-2TB-WIFI-SIL', 2500),
    (99, 'iPad Pro 13-inch 2TB Wi-Fi + Cellular Space Black', 'M5 chip, 13-inch display', 'IPAD-PRO13-2TB-CELL-SPABLA', 2700),
    (100, 'iPad Pro 13-inch 2TB Wi-Fi + Cellular Silver', 'M5 chip, 13-inch display', 'IPAD-PRO13-2TB-CELL-SIL', 2700),
    -- iPad Air
    (101, 'iPad Air 11-inch 128GB Wi-Fi Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-WIFI-SPAGRA', 700),
    (102, 'iPad Air 11-inch 128GB Wi-Fi Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-WIFI-BLU', 700),
    (103, 'iPad Air 11-inch 128GB Wi-Fi Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-WIFI-PUR', 700),
    (104, 'iPad Air 11-inch 128GB Wi-Fi Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-WIFI-STA', 700),
    (105, 'iPad Air 11-inch 128GB Wi-Fi + Cellular Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-CELL-SPAGRA', 900),
    (106, 'iPad Air 11-inch 128GB Wi-Fi + Cellular Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-CELL-BLU', 900),
    (107, 'iPad Air 11-inch 128GB Wi-Fi + Cellular Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-CELL-PUR', 900),
    (108, 'iPad Air 11-inch 128GB Wi-Fi + Cellular Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-128GB-CELL-STA', 900),
    (109, 'iPad Air 11-inch 256GB Wi-Fi Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-WIFI-SPAGRA', 800),
    (110, 'iPad Air 11-inch 256GB Wi-Fi Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-WIFI-BLU', 800),
    (111, 'iPad Air 11-inch 256GB Wi-Fi Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-WIFI-PUR', 800),
    (112, 'iPad Air 11-inch 256GB Wi-Fi Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-WIFI-STA', 800),
    (113, 'iPad Air 11-inch 256GB Wi-Fi + Cellular Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-CELL-SPAGRA', 1000),
    (114, 'iPad Air 11-inch 256GB Wi-Fi + Cellular Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-CELL-BLU', 1000),
    (115, 'iPad Air 11-inch 256GB Wi-Fi + Cellular Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-CELL-PUR', 1000),
    (116, 'iPad Air 11-inch 256GB Wi-Fi + Cellular Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-256GB-CELL-STA', 1000),
    (117, 'iPad Air 11-inch 512GB Wi-Fi Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-WIFI-SPAGRA', 1000),
    (118, 'iPad Air 11-inch 512GB Wi-Fi Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-WIFI-BLU', 1000),
    (119, 'iPad Air 11-inch 512GB Wi-Fi Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-WIFI-PUR', 1000),
    (120, 'iPad Air 11-inch 512GB Wi-Fi Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-WIFI-STA', 1000),
    (121, 'iPad Air 11-inch 512GB Wi-Fi + Cellular Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-CELL-SPAGRA', 1200),
    (122, 'iPad Air 11-inch 512GB Wi-Fi + Cellular Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-CELL-BLU', 1200),
    (123, 'iPad Air 11-inch 512GB Wi-Fi + Cellular Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-CELL-PUR', 1200),
    (124, 'iPad Air 11-inch 512GB Wi-Fi + Cellular Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-512GB-CELL-STA', 1200),
    (125, 'iPad Air 11-inch 1TB Wi-Fi Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-WIFI-SPAGRA', 1200),
    (126, 'iPad Air 11-inch 1TB Wi-Fi Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-WIFI-BLU', 1200),
    (127, 'iPad Air 11-inch 1TB Wi-Fi Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-WIFI-PUR', 1200),
    (128, 'iPad Air 11-inch 1TB Wi-Fi Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-WIFI-STA', 1200),
    (129, 'iPad Air 11-inch 1TB Wi-Fi + Cellular Space Gray', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-CELL-SPAGRA', 1400),
    (130, 'iPad Air 11-inch 1TB Wi-Fi + Cellular Blue', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-CELL-BLU', 1400),
    (131, 'iPad Air 11-inch 1TB Wi-Fi + Cellular Purple', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-CELL-PUR', 1400),
    (132, 'iPad Air 11-inch 1TB Wi-Fi + Cellular Starlight', 'M4 chip, 11-inch display', 'IPAD-AIR11-1TB-CELL-STA', 1400),
    (133, 'iPad Air 13-inch 128GB Wi-Fi Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-WIFI-SPAGRA', 900),
    (134, 'iPad Air 13-inch 128GB Wi-Fi Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-WIFI-BLU', 900),
    (135, 'iPad Air 13-inch 128GB Wi-Fi Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-WIFI-PUR', 900),
    (136, 'iPad Air 13-inch 128GB Wi-Fi Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-WIFI-STA', 900),
    (137, 'iPad Air 13-inch 128GB Wi-Fi + Cellular Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-CELL-SPAGRA', 1100),
    (138, 'iPad Air 13-inch 128GB Wi-Fi + Cellular Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-CELL-BLU', 1100),
    (139, 'iPad Air 13-inch 128GB Wi-Fi + Cellular Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-CELL-PUR', 1100),
    (140, 'iPad Air 13-inch 128GB Wi-Fi + Cellular Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-128GB-CELL-STA', 1100),
    (141, 'iPad Air 13-inch 256GB Wi-Fi Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-WIFI-SPAGRA', 1000),
    (142, 'iPad Air 13-inch 256GB Wi-Fi Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-WIFI-BLU', 1000),
    (143, 'iPad Air 13-inch 256GB Wi-Fi Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-WIFI-PUR', 1000),
    (144, 'iPad Air 13-inch 256GB Wi-Fi Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-WIFI-STA', 1000),
    (145, 'iPad Air 13-inch 256GB Wi-Fi + Cellular Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-CELL-SPAGRA', 1200),
    (146, 'iPad Air 13-inch 256GB Wi-Fi + Cellular Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-CELL-BLU', 1200),
    (147, 'iPad Air 13-inch 256GB Wi-Fi + Cellular Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-CELL-PUR', 1200),
    (148, 'iPad Air 13-inch 256GB Wi-Fi + Cellular Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-256GB-CELL-STA', 1200),
    (149, 'iPad Air 13-inch 512GB Wi-Fi Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-WIFI-SPAGRA', 1200),
    (150, 'iPad Air 13-inch 512GB Wi-Fi Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-WIFI-BLU', 1200),
    (151, 'iPad Air 13-inch 512GB Wi-Fi Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-WIFI-PUR', 1200),
    (152, 'iPad Air 13-inch 512GB Wi-Fi Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-WIFI-STA', 1200),
    (153, 'iPad Air 13-inch 512GB Wi-Fi + Cellular Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-CELL-SPAGRA', 1400),
    (154, 'iPad Air 13-inch 512GB Wi-Fi + Cellular Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-CELL-BLU', 1400),
    (155, 'iPad Air 13-inch 512GB Wi-Fi + Cellular Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-CELL-PUR', 1400),
    (156, 'iPad Air 13-inch 512GB Wi-Fi + Cellular Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-512GB-CELL-STA', 1400),
    (157, 'iPad Air 13-inch 1TB Wi-Fi Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-WIFI-SPAGRA', 1400),
    (158, 'iPad Air 13-inch 1TB Wi-Fi Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-WIFI-BLU', 1400),
    (159, 'iPad Air 13-inch 1TB Wi-Fi Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-WIFI-PUR', 1400),
    (160, 'iPad Air 13-inch 1TB Wi-Fi Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-WIFI-STA', 1400),
    (161, 'iPad Air 13-inch 1TB Wi-Fi + Cellular Space Gray', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-CELL-SPAGRA', 1600),
    (162, 'iPad Air 13-inch 1TB Wi-Fi + Cellular Blue', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-CELL-BLU', 1600),
    (163, 'iPad Air 13-inch 1TB Wi-Fi + Cellular Purple', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-CELL-PUR', 1600),
    (164, 'iPad Air 13-inch 1TB Wi-Fi + Cellular Starlight', 'M4 chip, 13-inch display', 'IPAD-AIR13-1TB-CELL-STA', 1600),
    -- iPad mini
    (165, 'iPad mini 8.5-inch 128GB Wi-Fi Midnight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-128GB-WIFI-MID', 700),
    (166, 'iPad mini 8.5-inch 128GB Wi-Fi Starlight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-128GB-WIFI-STA', 700),
    (167, 'iPad mini 8.5-inch 128GB Wi-Fi + Cellular Midnight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-128GB-CELL-MID', 800),
    (168, 'iPad mini 8.5-inch 128GB Wi-Fi + Cellular Starlight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-128GB-CELL-STA', 800),
    (169, 'iPad mini 8.5-inch 256GB Wi-Fi Midnight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-256GB-WIFI-MID', 800),
    (170, 'iPad mini 8.5-inch 256GB Wi-Fi Starlight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-256GB-WIFI-STA', 800),
    (171, 'iPad mini 8.5-inch 256GB Wi-Fi + Cellular Midnight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-256GB-CELL-MID', 900),
    (172, 'iPad mini 8.5-inch 256GB Wi-Fi + Cellular Starlight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-256GB-CELL-STA', 900),
    (173, 'iPad mini 8.5-inch 512GB Wi-Fi Midnight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-512GB-WIFI-MID', 1000),
    (174, 'iPad mini 8.5-inch 512GB Wi-Fi Starlight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-512GB-WIFI-STA', 1000),
    (175, 'iPad mini 8.5-inch 512GB Wi-Fi + Cellular Midnight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-512GB-CELL-MID', 1100),
    (176, 'iPad mini 8.5-inch 512GB Wi-Fi + Cellular Starlight', 'A20 Pro chip, 8.5-inch display', 'IPAD-MINI85-512GB-CELL-STA', 1100),
    -- iPad
    (177, 'iPad 11-inch 128GB Wi-Fi Blue', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-WIFI-BLU', 400),
    (178, 'iPad 11-inch 128GB Wi-Fi Pink', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-WIFI-PIN', 400),
    (179, 'iPad 11-inch 128GB Wi-Fi Yellow', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-WIFI-YEL', 400),
    (180, 'iPad 11-inch 128GB Wi-Fi Silver', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-WIFI-SIL', 400),
    (181, 'iPad 11-inch 128GB Wi-Fi + Cellular Blue', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-CELL-BLU', 600),
    (182, 'iPad 11-inch 128GB Wi-Fi + Cellular Pink', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-CELL-PIN', 600),
    (183, 'iPad 11-inch 128GB Wi-Fi + Cellular Yellow', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-CELL-YEL', 600),
    (184, 'iPad 11-inch 128GB Wi-Fi + Cellular Silver', 'A16 chip, 11-inch display', 'IPAD-STD11-128GB-CELL-SIL', 600),
    (185, 'iPad 11-inch 256GB Wi-Fi Blue', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-WIFI-BLU', 500),
    (186, 'iPad 11-inch 256GB Wi-Fi Pink', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-WIFI-PIN', 500),
    (187, 'iPad 11-inch 256GB Wi-Fi Yellow', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-WIFI-YEL', 500),
    (188, 'iPad 11-inch 256GB Wi-Fi Silver', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-WIFI-SIL', 500),
    (189, 'iPad 11-inch 256GB Wi-Fi + Cellular Blue', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-CELL-BLU', 700),
    (190, 'iPad 11-inch 256GB Wi-Fi + Cellular Pink', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-CELL-PIN', 700),
    (191, 'iPad 11-inch 256GB Wi-Fi + Cellular Yellow', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-CELL-YEL', 700),
    (192, 'iPad 11-inch 256GB Wi-Fi + Cellular Silver', 'A16 chip, 11-inch display', 'IPAD-STD11-256GB-CELL-SIL', 700),
    (193, 'iPad 11-inch 512GB Wi-Fi Blue', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-WIFI-BLU', 700),
    (194, 'iPad 11-inch 512GB Wi-Fi Pink', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-WIFI-PIN', 700),
    (195, 'iPad 11-inch 512GB Wi-Fi Yellow', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-WIFI-YEL', 700),
    (196, 'iPad 11-inch 512GB Wi-Fi Silver', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-WIFI-SIL', 700),
    (197, 'iPad 11-inch 512GB Wi-Fi + Cellular Blue', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-CELL-BLU', 900),
    (198, 'iPad 11-inch 512GB Wi-Fi + Cellular Pink', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-CELL-PIN', 900),
    (199, 'iPad 11-inch 512GB Wi-Fi + Cellular Yellow', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-CELL-YEL', 900),
    (200, 'iPad 11-inch 512GB Wi-Fi + Cellular Silver', 'A16 chip, 11-inch display', 'IPAD-STD11-512GB-CELL-SIL', 900),
    -- MacBook Neo
    (201, 'MacBook Neo A18 Pro 8GB 256GB Silver', 'A18 Pro chip, 8GB memory, 256GB storage', 'MAC-NEO-A18PRO-8GB-256GB-SIL', 700),
    (202, 'MacBook Neo A18 Pro 8GB 256GB Blush', 'A18 Pro chip, 8GB memory, 256GB storage', 'MAC-NEO-A18PRO-8GB-256GB-BLU', 700),
    (203, 'MacBook Neo A18 Pro 8GB 256GB Citrus', 'A18 Pro chip, 8GB memory, 256GB storage', 'MAC-NEO-A18PRO-8GB-256GB-CIT', 700),
    (204, 'MacBook Neo A18 Pro 8GB 256GB Indigo', 'A18 Pro chip, 8GB memory, 256GB storage', 'MAC-NEO-A18PRO-8GB-256GB-IND', 700),
    (205, 'MacBook Neo A18 Pro 8GB 512GB Silver', 'A18 Pro chip, 8GB memory, 512GB storage', 'MAC-NEO-A18PRO-8GB-512GB-SIL', 800),
    (206, 'MacBook Neo A18 Pro 8GB 512GB Blush', 'A18 Pro chip, 8GB memory, 512GB storage', 'MAC-NEO-A18PRO-8GB-512GB-BLU', 800),
    (207, 'MacBook Neo A18 Pro 8GB 512GB Citrus', 'A18 Pro chip, 8GB memory, 512GB storage', 'MAC-NEO-A18PRO-8GB-512GB-CIT', 800),
    (208, 'MacBook Neo A18 Pro 8GB 512GB Indigo', 'A18 Pro chip, 8GB memory, 512GB storage', 'MAC-NEO-A18PRO-8GB-512GB-IND', 800),
    -- MacBook Air 13-inch
    (209, 'MacBook Air 13-inch M5 16GB 512GB Sky Blue', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR13-M5-16GB-512GB-SKYBLU', 1300),
    (210, 'MacBook Air 13-inch M5 16GB 512GB Silver', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR13-M5-16GB-512GB-SIL', 1300),
    (211, 'MacBook Air 13-inch M5 16GB 512GB Starlight', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR13-M5-16GB-512GB-STA', 1300),
    (212, 'MacBook Air 13-inch M5 16GB 512GB Midnight', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR13-M5-16GB-512GB-MID', 1300),
    (213, 'MacBook Air 13-inch M5 16GB 1TB Sky Blue', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR13-M5-16GB-1TB-SKYBLU', 1500),
    (214, 'MacBook Air 13-inch M5 16GB 1TB Silver', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR13-M5-16GB-1TB-SIL', 1500),
    (215, 'MacBook Air 13-inch M5 16GB 1TB Starlight', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR13-M5-16GB-1TB-STA', 1500),
    (216, 'MacBook Air 13-inch M5 16GB 1TB Midnight', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR13-M5-16GB-1TB-MID', 1500),
    (217, 'MacBook Air 13-inch M5 24GB 1TB Sky Blue', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR13-M5-24GB-1TB-SKYBLU', 1700),
    (218, 'MacBook Air 13-inch M5 24GB 1TB Silver', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR13-M5-24GB-1TB-SIL', 1700),
    (219, 'MacBook Air 13-inch M5 24GB 1TB Starlight', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR13-M5-24GB-1TB-STA', 1700),
    (220, 'MacBook Air 13-inch M5 24GB 1TB Midnight', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR13-M5-24GB-1TB-MID', 1700),
    -- MacBook Air 15-inch
    (221, 'MacBook Air 15-inch M5 16GB 512GB Sky Blue', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR15-M5-16GB-512GB-SKYBLU', 1500),
    (222, 'MacBook Air 15-inch M5 16GB 512GB Silver', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR15-M5-16GB-512GB-SIL', 1500),
    (223, 'MacBook Air 15-inch M5 16GB 512GB Starlight', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR15-M5-16GB-512GB-STA', 1500),
    (224, 'MacBook Air 15-inch M5 16GB 512GB Midnight', 'M5 chip, 16GB memory, 512GB storage', 'MAC-AIR15-M5-16GB-512GB-MID', 1500),
    (225, 'MacBook Air 15-inch M5 16GB 1TB Sky Blue', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR15-M5-16GB-1TB-SKYBLU', 1700),
    (226, 'MacBook Air 15-inch M5 16GB 1TB Silver', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR15-M5-16GB-1TB-SIL', 1700),
    (227, 'MacBook Air 15-inch M5 16GB 1TB Starlight', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR15-M5-16GB-1TB-STA', 1700),
    (228, 'MacBook Air 15-inch M5 16GB 1TB Midnight', 'M5 chip, 16GB memory, 1TB storage', 'MAC-AIR15-M5-16GB-1TB-MID', 1700),
    (229, 'MacBook Air 15-inch M5 24GB 1TB Sky Blue', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR15-M5-24GB-1TB-SKYBLU', 1900),
    (230, 'MacBook Air 15-inch M5 24GB 1TB Silver', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR15-M5-24GB-1TB-SIL', 1900),
    (231, 'MacBook Air 15-inch M5 24GB 1TB Starlight', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR15-M5-24GB-1TB-STA', 1900),
    (232, 'MacBook Air 15-inch M5 24GB 1TB Midnight', 'M5 chip, 24GB memory, 1TB storage', 'MAC-AIR15-M5-24GB-1TB-MID', 1900),
    -- MacBook Pro 14-inch
    (233, 'MacBook Pro 14-inch M6 16GB 1TB Space Black', 'M6 chip, 16GB memory, 1TB storage', 'MAC-PRO14-M6-16GB-1TB-SPABLA', 2000),
    (234, 'MacBook Pro 14-inch M6 16GB 1TB Silver', 'M6 chip, 16GB memory, 1TB storage', 'MAC-PRO14-M6-16GB-1TB-SIL', 2000),
    (235, 'MacBook Pro 14-inch M6 24GB 1TB Space Black', 'M6 chip, 24GB memory, 1TB storage', 'MAC-PRO14-M6-24GB-1TB-SPABLA', 2200),
    (236, 'MacBook Pro 14-inch M6 24GB 1TB Silver', 'M6 chip, 24GB memory, 1TB storage', 'MAC-PRO14-M6-24GB-1TB-SIL', 2200),
    (237, 'MacBook Pro 14-inch M5 Pro 24GB 1TB Space Black', 'M5 Pro chip, 24GB memory, 1TB storage', 'MAC-PRO14-M5PRO-24GB-1TB-SPABLA', 2500),
    (238, 'MacBook Pro 14-inch M5 Pro 24GB 1TB Silver', 'M5 Pro chip, 24GB memory, 1TB storage', 'MAC-PRO14-M5PRO-24GB-1TB-SIL', 2500),
    (239, 'MacBook Pro 14-inch M5 Max 36GB 2TB Space Black', 'M5 Max chip, 36GB memory, 2TB storage', 'MAC-PRO14-M5MAX-36GB-2TB-SPABLA', 3900),
    (240, 'MacBook Pro 14-inch M5 Max 36GB 2TB Silver', 'M5 Max chip, 36GB memory, 2TB storage', 'MAC-PRO14-M5MAX-36GB-2TB-SIL', 3900),
    -- MacBook Pro 16-inch
    (241, 'MacBook Pro 16-inch M5 Pro 24GB 1TB Space Black', 'M5 Pro chip, 24GB memory, 1TB storage', 'MAC-PRO16-M5PRO-24GB-1TB-SPABLA', 3000),
    (242, 'MacBook Pro 16-inch M5 Pro 24GB 1TB Silver', 'M5 Pro chip, 24GB memory, 1TB storage', 'MAC-PRO16-M5PRO-24GB-1TB-SIL', 3000),
    (243, 'MacBook Pro 16-inch M5 Pro 48GB 1TB Space Black', 'M5 Pro chip, 48GB memory, 1TB storage', 'MAC-PRO16-M5PRO-48GB-1TB-SPABLA', 3400),
    (244, 'MacBook Pro 16-inch M5 Pro 48GB 1TB Silver', 'M5 Pro chip, 48GB memory, 1TB storage', 'MAC-PRO16-M5PRO-48GB-1TB-SIL', 3400),
    (245, 'MacBook Pro 16-inch M5 Max 36GB 2TB Space Black', 'M5 Max chip, 36GB memory, 2TB storage', 'MAC-PRO16-M5MAX-36GB-2TB-SPABLA', 4200),
    (246, 'MacBook Pro 16-inch M5 Max 36GB 2TB Silver', 'M5 Max chip, 36GB memory, 2TB storage', 'MAC-PRO16-M5MAX-36GB-2TB-SIL', 4200),
    -- iMac 24-inch
    (247, 'iMac 24-inch M6 16GB 256GB Blue', 'M6 chip, 16GB memory, 256GB storage', 'MAC-IMAC-M6-16GB-256GB-BLU', 1500),
    (248, 'iMac 24-inch M6 16GB 256GB Purple', 'M6 chip, 16GB memory, 256GB storage', 'MAC-IMAC-M6-16GB-256GB-PUR', 1500),
    (249, 'iMac 24-inch M6 16GB 256GB Pink', 'M6 chip, 16GB memory, 256GB storage', 'MAC-IMAC-M6-16GB-256GB-PIN', 1500),
    (250, 'iMac 24-inch M6 16GB 256GB Orange', 'M6 chip, 16GB memory, 256GB storage', 'MAC-IMAC-M6-16GB-256GB-ORA', 1500),
    (251, 'iMac 24-inch M6 16GB 256GB Yellow', 'M6 chip, 16GB memory, 256GB storage', 'MAC-IMAC-M6-16GB-256GB-YEL', 1500),
    (252, 'iMac 24-inch M6 16GB 256GB Green', 'M6 chip, 16GB memory, 256GB storage', 'MAC-IMAC-M6-16GB-256GB-GRE', 1500),
    (253, 'iMac 24-inch M6 16GB 256GB Silver', 'M6 chip, 16GB memory, 256GB storage', 'MAC-IMAC-M6-16GB-256GB-SIL', 1500),
    (254, 'iMac 24-inch M6 16GB 512GB Blue', 'M6 chip, 16GB memory, 512GB storage', 'MAC-IMAC-M6-16GB-512GB-BLU', 1700),
    (255, 'iMac 24-inch M6 16GB 512GB Purple', 'M6 chip, 16GB memory, 512GB storage', 'MAC-IMAC-M6-16GB-512GB-PUR', 1700),
    (256, 'iMac 24-inch M6 16GB 512GB Pink', 'M6 chip, 16GB memory, 512GB storage', 'MAC-IMAC-M6-16GB-512GB-PIN', 1700),
    (257, 'iMac 24-inch M6 16GB 512GB Orange', 'M6 chip, 16GB memory, 512GB storage', 'MAC-IMAC-M6-16GB-512GB-ORA', 1700),
    (258, 'iMac 24-inch M6 16GB 512GB Yellow', 'M6 chip, 16GB memory, 512GB storage', 'MAC-IMAC-M6-16GB-512GB-YEL', 1700),
    (259, 'iMac 24-inch M6 16GB 512GB Green', 'M6 chip, 16GB memory, 512GB storage', 'MAC-IMAC-M6-16GB-512GB-GRE', 1700),
    (260, 'iMac 24-inch M6 16GB 512GB Silver', 'M6 chip, 16GB memory, 512GB storage', 'MAC-IMAC-M6-16GB-512GB-SIL', 1700),
    -- Mac mini
    (261, 'Mac mini M6 16GB 256GB Silver', 'M6 chip, 16GB memory, 256GB storage', 'MAC-MINI-M6-16GB-256GB-SIL', 900),
    (262, 'Mac mini M6 16GB 512GB Silver', 'M6 chip, 16GB memory, 512GB storage', 'MAC-MINI-M6-16GB-512GB-SIL', 1100),
    (263, 'Mac mini M5 Pro 24GB 512GB Silver', 'M5 Pro chip, 24GB memory, 512GB storage', 'MAC-MINI-M5PRO-24GB-512GB-SIL', 1700),
    -- Mac Studio
    (264, 'Mac Studio M5 Max 36GB 512GB Silver', 'M5 Max chip, 36GB memory, 512GB storage', 'MAC-STUDIO-M5MAX-36GB-512GB-SIL', 2500),
    (265, 'Mac Studio M5 Ultra 96GB 1TB Silver', 'M5 Ultra chip, 96GB memory, 1TB storage', 'MAC-STUDIO-M5ULTRA-96GB-1TB-SIL', 5500),
    -- Apple Watch
    (266, 'Apple Watch Series 12 42mm Aluminum GPS Dark Bronze', '42mm aluminum case, GPS', 'WAT-S12-ALU-42mm-GPS-DARBRO', 400),
    (267, 'Apple Watch Series 12 42mm Aluminum GPS Light Gold', '42mm aluminum case, GPS', 'WAT-S12-ALU-42mm-GPS-LIGGOL', 400),
    (268, 'Apple Watch Series 12 42mm Aluminum GPS Black', '42mm aluminum case, GPS', 'WAT-S12-ALU-42mm-GPS-BLA', 400),
    (269, 'Apple Watch Series 12 42mm Aluminum GPS Space Gray', '42mm aluminum case, GPS', 'WAT-S12-ALU-42mm-GPS-SPAGRA', 400),
    (270, 'Apple Watch Series 12 42mm Aluminum GPS + Cellular Dark Bronze', '42mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-42mm-CELL-DARBRO', 500),
    (271, 'Apple Watch Series 12 42mm Aluminum GPS + Cellular Light Gold', '42mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-42mm-CELL-LIGGOL', 500),
    (272, 'Apple Watch Series 12 42mm Aluminum GPS + Cellular Black', '42mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-42mm-CELL-BLA', 500),
    (273, 'Apple Watch Series 12 42mm Aluminum GPS + Cellular Space Gray', '42mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-42mm-CELL-SPAGRA', 500),
    (274, 'Apple Watch Series 12 46mm Aluminum GPS Dark Bronze', '46mm aluminum case, GPS', 'WAT-S12-ALU-46mm-GPS-DARBRO', 400),
    (275, 'Apple Watch Series 12 46mm Aluminum GPS Light Gold', '46mm aluminum case, GPS', 'WAT-S12-ALU-46mm-GPS-LIGGOL', 400),
    (276, 'Apple Watch Series 12 46mm Aluminum GPS Black', '46mm aluminum case, GPS', 'WAT-S12-ALU-46mm-GPS-BLA', 400),
    (277, 'Apple Watch Series 12 46mm Aluminum GPS Space Gray', '46mm aluminum case, GPS', 'WAT-S12-ALU-46mm-GPS-SPAGRA', 400),
    (278, 'Apple Watch Series 12 46mm Aluminum GPS + Cellular Dark Bronze', '46mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-46mm-CELL-DARBRO', 500),
    (279, 'Apple Watch Series 12 46mm Aluminum GPS + Cellular Light Gold', '46mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-46mm-CELL-LIGGOL', 500),
    (280, 'Apple Watch Series 12 46mm Aluminum GPS + Cellular Black', '46mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-46mm-CELL-BLA', 500),
    (281, 'Apple Watch Series 12 46mm Aluminum GPS + Cellular Space Gray', '46mm aluminum case, GPS + Cellular', 'WAT-S12-ALU-46mm-CELL-SPAGRA', 500),
    (282, 'Apple Watch Series 12 42mm Titanium GPS + Cellular Radiant Gold', '42mm titanium case, GPS + Cellular', 'WAT-S12-TIT-42mm-CELL-RADGOL', 700),
    (283, 'Apple Watch Series 12 42mm Titanium GPS + Cellular Natural', '42mm titanium case, GPS + Cellular', 'WAT-S12-TIT-42mm-CELL-NAT', 700),
    (284, 'Apple Watch Series 12 46mm Titanium GPS + Cellular Radiant Gold', '46mm titanium case, GPS + Cellular', 'WAT-S12-TIT-46mm-CELL-RADGOL', 700),
    (285, 'Apple Watch Series 12 46mm Titanium GPS + Cellular Natural', '46mm titanium case, GPS + Cellular', 'WAT-S12-TIT-46mm-CELL-NAT', 700),
    (286, 'Apple Watch Series 12 42mm Ceramic GPS + Cellular Pearl White', '42mm ceramic case, GPS + Cellular', 'WAT-S12-CER-42mm-CELL-PEAWHI', 900),
    (287, 'Apple Watch Series 12 42mm Ceramic GPS + Cellular Night Blue', '42mm ceramic case, GPS + Cellular', 'WAT-S12-CER-42mm-CELL-NIGBLU', 900),
    (288, 'Apple Watch Series 12 46mm Ceramic GPS + Cellular Pearl White', '46mm ceramic case, GPS + Cellular', 'WAT-S12-CER-46mm-CELL-PEAWHI', 900),
    (289, 'Apple Watch Series 12 46mm Ceramic GPS + Cellular Night Blue', '46mm ceramic case, GPS + Cellular', 'WAT-S12-CER-46mm-CELL-NIGBLU', 900),
    (290, 'Apple Watch Ultra 4 49mm Titanium GPS + Cellular Natural', '49mm titanium case, GPS + Cellular', 'WAT-U4-TIT-49mm-CELL-NAT', 800),
    (291, 'Apple Watch Ultra 4 49mm Titanium GPS + Cellular Black', '49mm titanium case, GPS + Cellular', 'WAT-U4-TIT-49mm-CELL-BLA', 800),
    (292, 'Apple Watch SE 3 40mm Aluminum GPS Midnight', '40mm aluminum case, GPS', 'WAT-SE3-ALU-40mm-GPS-MID', 200),
    (293, 'Apple Watch SE 3 40mm Aluminum GPS Starlight', '40mm aluminum case, GPS', 'WAT-SE3-ALU-40mm-GPS-STA', 200),
    (294, 'Apple Watch SE 3 40mm Aluminum GPS + Cellular Midnight', '40mm aluminum case, GPS + Cellular', 'WAT-SE3-ALU-40mm-CELL-MID', 300),
    (295, 'Apple Watch SE 3 40mm Aluminum GPS + Cellular Starlight', '40mm aluminum case, GPS + Cellular', 'WAT-SE3-ALU-40mm-CELL-STA', 300),
    (296, 'Apple Watch SE 3 44mm Aluminum GPS Midnight', '44mm aluminum case, GPS', 'WAT-SE3-ALU-44mm-GPS-MID', 300),
    (297, 'Apple Watch SE 3 44mm Aluminum GPS Starlight', '44mm aluminum case, GPS', 'WAT-SE3-ALU-44mm-GPS-STA', 300),
    (298, 'Apple Watch SE 3 44mm Aluminum GPS + Cellular Midnight', '44mm aluminum case, GPS + Cellular', 'WAT-SE3-ALU-44mm-CELL-MID', 300),
    (299, 'Apple Watch SE 3 44mm Aluminum GPS + Cellular Starlight', '44mm aluminum case, GPS + Cellular', 'WAT-SE3-ALU-44mm-CELL-STA', 300),
    -- AirPods, TV and Home, Vision, Displays, Accessories
    (300, 'AirPods 5', 'Open-ear wireless earbuds', 'AUD-AP5', 100),
    (301, 'AirPods 5 with Wireless Charging Case', 'Open-ear wireless earbuds', 'AUD-AP5-WC', 100),
    (302, 'AirPods Pro 3', 'In-ear earbuds with noise cancellation', 'AUD-APP3', 200),
    (303, 'AirPods Max 2 Midnight', 'Over-ear headphones', 'AUD-MAX2-MID', 500),
    (304, 'AirPods Max 2 Starlight', 'Over-ear headphones', 'AUD-MAX2-STA', 500),
    (305, 'AirPods Max 2 Blue', 'Over-ear headphones', 'AUD-MAX2-BLU', 500),
    (306, 'AirPods Max 2 Purple', 'Over-ear headphones', 'AUD-MAX2-PUR', 500),
    (307, 'AirPods Max 2 Orange', 'Over-ear headphones', 'AUD-MAX2-ORA', 500),
    (308, 'HomePod 2nd generation Midnight', 'Smart speaker', 'HOME-HP2-MID', 300),
    (309, 'HomePod 2nd generation White', 'Smart speaker', 'HOME-HP2-WHI', 300),
    (310, 'HomePod mini 2 Midnight', 'Compact smart speaker', 'HOME-HPM2-MID', 100),
    (311, 'HomePod mini 2 White', 'Compact smart speaker', 'HOME-HPM2-WHI', 100),
    (312, 'Apple TV 4K 4th generation', 'Streaming box', 'HOME-ATV4K', 300),
    (313, 'Apple HomeView', 'Smart home display', 'HOME-VIEW', 300),
    (314, 'Apple Vision Pro M5 256GB', 'Spatial computer', 'VIS-PRO-256GB', 3700),
    (315, 'Apple Vision Pro M5 512GB', 'Spatial computer', 'VIS-PRO-512GB', 3900),
    (316, 'Apple Vision Pro M5 1TB', 'Spatial computer', 'VIS-PRO-1TB', 4200),
    (317, 'Studio Display', 'Desktop display', 'DSP-STUDIO', 1600),
    (318, 'Studio Display XDR', 'Professional XDR desktop display', 'DSP-XDR', 3300),
    (319, 'AirTag 1 Pack', 'Item tracker', 'ACC-AIRTAG-1', 100),
    (320, 'AirTag 4 Pack', 'Item trackers, pack of four', 'ACC-AIRTAG-4', 100),
    (321, 'Apple Pencil Pro', 'Stylus for iPad', 'ACC-PENCIL-PRO', 100),
    (322, 'Apple Pencil USB-C', 'Stylus for iPad', 'ACC-PENCIL-USBC', 100),
    (323, 'Magic Keyboard for iPad Pro 11-inch', 'Keyboard case with trackpad', 'ACC-MKB-PRO11', 300),
    (324, 'Magic Keyboard for iPad Pro 13-inch', 'Keyboard case with trackpad', 'ACC-MKB-PRO13', 300),
    (325, 'Magic Keyboard for iPad Air 13-inch', 'Keyboard case with trackpad', 'ACC-MKB-AIR13', 300),
    (326, 'Smart Folio', 'iPad cover', 'ACC-FOLIO', 100),
    (327, 'Magic Keyboard', 'Wireless Mac keyboard', 'ACC-MK', 100),
    (328, 'Magic Keyboard with Touch ID', 'Wireless Mac keyboard', 'ACC-MK-TID', 100),
    (329, 'Magic Keyboard with Touch ID and Numeric Keypad', 'Wireless Mac keyboard', 'ACC-MK-NUM', 200),
    (330, 'Magic Mouse White', 'Wireless mouse', 'ACC-MOUSE-WHI', 100),
    (331, 'Magic Mouse Black', 'Wireless mouse', 'ACC-MOUSE-BLA', 100),
    (332, 'Magic Trackpad White', 'Wireless trackpad', 'ACC-TRACK-WHI', 100),
    (333, 'Magic Trackpad Black', 'Wireless trackpad', 'ACC-TRACK-BLA', 100);

-- 5. Link products to categories by SKU or name. A product can be in several categories.
INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 1 FROM product AS p WHERE p.sku LIKE 'IPH-%';  -- iPhone

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 2 FROM product AS p WHERE p.sku LIKE 'IPAD-%';  -- iPad

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 3 FROM product AS p WHERE p.sku LIKE 'MAC-%';  -- Mac

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 4 FROM product AS p WHERE p.sku LIKE 'WAT-%';  -- Apple Watch

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 5 FROM product AS p WHERE p.sku LIKE 'AUD-%' OR p.sku LIKE 'HOME-HP%';  -- Audio

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 6 FROM product AS p WHERE p.sku LIKE 'HOME-%';  -- TV and Home

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 7 FROM product AS p WHERE p.sku LIKE 'VIS-%';  -- Vision

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 8 FROM product AS p WHERE p.sku LIKE 'DSP-%';  -- Displays

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 9 FROM product AS p WHERE p.sku LIKE 'ACC-%';  -- Accessories

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 10 FROM product AS p WHERE p.product_name LIKE 'MacBook%';  -- Laptops

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 11 FROM product AS p WHERE p.sku LIKE 'MAC-%' AND p.product_name NOT LIKE 'MacBook%';  -- Desktops

INSERT INTO product_category (product_id, category_id)
SELECT p.product_id, 12 FROM product AS p WHERE p.sku LIKE 'WAT-%' OR p.sku LIKE 'AUD-%' OR p.sku LIKE 'VIS-%';  -- Wearables

-- 6. Orders. total_amount equals the sum of the order's items.
INSERT INTO orders (order_id, customer_id, order_number, order_date, order_status, total_amount, shipping_address_id)
VALUES
    (1, 1, 'ORD-0001', '2026-11-14 10:15:00', 'delivered', 1400, 1),
    (2, 2, 'ORD-0002', '2026-11-15 14:20:00', 'delivered', 1500, 3),
    (3, 3, 'ORD-0003', '2026-11-17 09:05:00', 'delivered', 1000, 4),
    (4, 4, 'ORD-0004', '2026-11-20 18:45:00', 'cancelled', 2200, 5),
    (5, 5, 'ORD-0005', '2026-11-23 11:30:00', 'delivered', 12300, 7),
    (6, 6, 'ORD-0006', '2026-11-27 08:00:00', 'delivered', 1300, 8),
    (7, 7, 'ORD-0007', '2026-11-27 21:10:00', 'delivered', 800, 9),
    (8, 8, 'ORD-0008', '2026-11-30 13:40:00', 'delivered', 2100, 10),
    (9, 1, 'ORD-0009', '2026-12-02 16:25:00', 'delivered', 600, 1),
    (10, 5, 'ORD-0010', '2026-12-05 10:50:00', 'delivered', 9000, 7),
    (11, 9, 'ORD-0011', '2026-12-08 12:00:00', 'shipped', 3900, 11),
    (12, 10, 'ORD-0012', '2026-12-10 19:35:00', 'cancelled', 2600, 12),
    (13, 2, 'ORD-0013', '2026-12-15 15:15:00', 'shipped', 1000, 3),
    (14, 6, 'ORD-0014', '2026-12-18 09:45:00', 'shipped', 4600, 8),
    (15, 7, 'ORD-0015', '2026-12-20 20:30:00', 'paid', 800, 9),
    (16, 11, 'ORD-0016', '2026-12-22 11:11:00', 'pending', 2300, NULL),
    (17, 1, 'ORD-0017', '2026-12-23 17:05:00', 'pending', 1000, 1);

-- 7. Order items. sub_total is generated, so it is not inserted.
INSERT INTO order_item (order_item_id, order_id, product_id, quantity, unit_price)
VALUES
    (1, 1, 10, 1, 1200),  -- 1 x iPhone 18 Pro 256GB Black
    (2, 1, 302, 1, 200),  -- 1 x AirPods Pro 3
    (3, 2, 212, 1, 1300),  -- 1 x MacBook Air 13-inch M5 16GB 512GB Midnight
    (4, 2, 331, 2, 100),  -- 2 x Magic Mouse Black
    (5, 3, 110, 1, 800),  -- 1 x iPad Air 11-inch 256GB Wi-Fi Blue
    (6, 3, 321, 1, 100),  -- 1 x Apple Pencil Pro
    (7, 3, 326, 1, 100),  -- 1 x Smart Folio
    (8, 4, 3, 1, 2200),  -- 1 x iPhone Duo 512GB Night Sky
    (9, 5, 265, 1, 5500),  -- 1 x Mac Studio M5 Ultra 96GB 1TB Silver
    (10, 5, 318, 2, 3300),  -- 2 x Studio Display XDR
    (11, 5, 329, 1, 200),  -- 1 x Magic Keyboard with Touch ID and Numeric Keypad
    (12, 6, 290, 1, 800),  -- 1 x Apple Watch Ultra 4 49mm Titanium GPS + Cellular Natural
    (13, 6, 303, 1, 500),  -- 1 x AirPods Max 2 Midnight
    (14, 7, 203, 1, 700),  -- 1 x MacBook Neo A18 Pro 8GB 256GB Citrus
    (15, 7, 300, 1, 100),  -- 1 x AirPods 5
    (16, 8, 57, 2, 900),  -- 2 x iPhone 17 256GB Sage
    (17, 8, 320, 3, 100),  -- 3 x AirTag 4 Pack
    (18, 9, 267, 1, 400),  -- 1 x Apple Watch Series 12 42mm Aluminum GPS Light Gold
    (19, 9, 311, 2, 100),  -- 2 x HomePod mini 2 White
    (20, 10, 254, 5, 1700),  -- 5 x iMac 24-inch M6 16GB 512GB Blue
    (21, 10, 332, 5, 100),  -- 5 x Magic Trackpad White
    (22, 11, 315, 1, 3900),  -- 1 x Apple Vision Pro M5 512GB
    (23, 12, 96, 1, 2300),  -- 1 x iPad Pro 13-inch 1TB Wi-Fi + Cellular Silver
    (24, 12, 324, 1, 300),  -- 1 x Magic Keyboard for iPad Pro 13-inch
    (25, 13, 65, 1, 700),  -- 1 x iPhone 17e 256GB Black
    (26, 13, 312, 1, 300),  -- 1 x Apple TV 4K 4th generation
    (27, 14, 245, 1, 4200),  -- 1 x MacBook Pro 16-inch M5 Max 36GB 2TB Space Black
    (28, 14, 319, 4, 100),  -- 4 x AirTag 1 Pack
    (29, 15, 166, 1, 700),  -- 1 x iPad mini 8.5-inch 128GB Wi-Fi Starlight
    (30, 15, 322, 1, 100),  -- 1 x Apple Pencil USB-C
    (31, 16, 36, 1, 1900),  -- 1 x iPhone 18 Pro Max 1TB Burgundy
    (32, 16, 302, 2, 200),  -- 2 x AirPods Pro 3
    (33, 17, 313, 1, 300),  -- 1 x Apple HomeView
    (34, 17, 308, 2, 300),  -- 2 x HomePod 2nd generation Midnight
    (35, 17, 320, 1, 100);  -- 1 x AirTag 4 Pack

COMMIT;

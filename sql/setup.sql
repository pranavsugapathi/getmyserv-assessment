CREATE TABLE providers (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    city VARCHAR(50) NOT NULL
);

INSERT INTO providers (id, name, category, city)
VALUES
    (1, 'Sparkle Home', 'Cleaning', 'Dubai'),
    (2, 'Quick Fix', 'Plumbing', 'Sharjah'),
    (3, 'Cool Comfort', 'AC Repair', 'Dubai'),
    (4, 'Bright Electric', 'Electrical', 'Abu Dhabi'),
    (5, 'Move Easy', 'Moving', 'Dubai'),
    (6, 'Fresh Space', 'Cleaning', 'Sharjah'),
    (7, 'Aqua Care', 'Plumbing', 'Abu Dhabi'),
    (8, 'Arctic Air', 'AC Repair', 'Sharjah'),
    (9, 'Power Pro', 'Electrical', 'Dubai'),
    (10, 'Swift Movers', 'Moving', 'Abu Dhabi');
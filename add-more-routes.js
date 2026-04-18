const mysql = require('mysql2/promise');
require('dotenv').config();

async function addMoreRoutes() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            multipleStatements: true
        });

        console.log('Connected to DB. Adding more routes for new cities...');

        const query = `
        INSERT INTO buses (name, type, total_seats) VALUES 
        ('Prakruti Travels', 'AC Sleeper', 40),
        ('Gujarat Travels', 'Non-AC Seater', 50),
        ('Kallada Travels', 'AC Sleeper', 35);

        SET @b1 = LAST_INSERT_ID();
        SET @b2 = @b1 + 1;
        SET @b3 = @b1 + 2;

        INSERT INTO routes (bus_id, origin, destination, departure_time, arrival_time, price) VALUES 
        (@b1, 'Kolkata', 'Bhubaneswar', DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 18 HOUR, DATE_ADD(CURDATE(), INTERVAL 2 DAY) + INTERVAL 6 HOUR, 1050.00),
        (@b2, 'Ahmedabad', 'Surat', DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 8 HOUR, DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 13 HOUR, 350.00),
        (@b3, 'Kochi', 'Thiruvananthapuram', DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 9 HOUR, DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 14 HOUR, 400.00),
        (@b1, 'Lucknow', 'Delhi', DATE_ADD(CURDATE(), INTERVAL 2 DAY) + INTERVAL 22 HOUR, DATE_ADD(CURDATE(), INTERVAL 3 DAY) + INTERVAL 6 HOUR, 850.00),
        (@b2, 'Surat', 'Mumbai', DATE_ADD(CURDATE(), INTERVAL 2 DAY) + INTERVAL 10 HOUR, DATE_ADD(CURDATE(), INTERVAL 2 DAY) + INTERVAL 16 HOUR, 600.00),
        (@b3, 'Chennai', 'Kochi', DATE_ADD(CURDATE(), INTERVAL 3 DAY) + INTERVAL 18 HOUR, DATE_ADD(CURDATE(), INTERVAL 4 DAY) + INTERVAL 6 HOUR, 1400.00);
        `;

        await connection.query(query);
        console.log('More cities and routes added successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Error adding more routes:', err);
        process.exit(1);
    }
}
addMoreRoutes();

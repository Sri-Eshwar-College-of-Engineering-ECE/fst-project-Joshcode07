const mysql = require('mysql2/promise');
require('dotenv').config();

async function addBuses() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            multipleStatements: true
        });

        console.log('Connected to DB. Adding more buses and routes...');

        const query = `
        INSERT INTO buses (name, type, total_seats) VALUES 
        ('Mercedes-Benz Multi-Axle', 'AC Sleeper', 36),
        ('Tata Marcopolo', 'Non-AC Seater', 55),
        ('Eicher Skyline', 'AC Seater', 45),
        ('Ashok Leyland Airavat', 'AC Sleeper', 40);

        SET @b1 = LAST_INSERT_ID();
        SET @b2 = @b1 + 1;
        SET @b3 = @b1 + 2;
        SET @b4 = @b1 + 3;

        INSERT INTO routes (bus_id, origin, destination, departure_time, arrival_time, price) VALUES 
        (@b1, 'Bangalore', 'Chennai', DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 8 HOUR, DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 14 HOUR, 1200.00),
        (@b2, 'Hyderabad', 'Bangalore', DATE_ADD(CURDATE(), INTERVAL 2 DAY) + INTERVAL 20 HOUR, DATE_ADD(CURDATE(), INTERVAL 3 DAY) + INTERVAL 5 HOUR, 950.00),
        (@b3, 'Delhi', 'Chandigarh', DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 9 HOUR, DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 14 HOUR, 500.00),
        (@b4, 'Mumbai', 'Goa', DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 22 HOUR, DATE_ADD(CURDATE(), INTERVAL 2 DAY) + INTERVAL 8 HOUR, 1500.00),
        (@b1, 'Chennai', 'Bangalore', DATE_ADD(CURDATE(), INTERVAL 3 DAY) + INTERVAL 10 HOUR, DATE_ADD(CURDATE(), INTERVAL 3 DAY) + INTERVAL 16 HOUR, 1200.00),
        (@b2, 'Pune', 'Mumbai', DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 6 HOUR, DATE_ADD(CURDATE(), INTERVAL 1 DAY) + INTERVAL 9 HOUR, 400.00);
        `;

        await connection.query(query);
        console.log('Additional buses and routes added successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Error adding buses:', err);
        process.exit(1);
    }
}
addBuses();

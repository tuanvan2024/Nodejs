const mysql = require('mysql2/promise');

async function connectAndQuery() {
    try {

        const connection = await mysql.createConnection({
            host: 'localhost',      
            user: 'root',           
            password: 'password',   
            database: 'foodora_db'  
        });
        console.log(' Kết nối đến MySQL thành công!');
        const [rows, fields] = await connection.execute('SELECT * FROM recipes LIMIT 5');
        
        console.log('Dữ liệu trả về:', rows);
        // Đóng kết nối sau khi xử lý xong
        await connection.end();
        console.log(' Đã đóng kết nối.');

    } catch (error) {
        console.error('Lỗi kết nối hoặc truy vấn MySQL:', error.message);
    }
}

connectAndQuery();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..')));

// CORS headers
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// In-memory storage for bookings (в реальном проекте используйте базу данных)
let bookings = [];
let bookingId = 1;

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../HTML/index.html'));
});

// API endpoint для записи на прием
app.post('/api/bookings', (req, res) => {
    try {
        const { name, phone, service, date, comment } = req.body;
        
        // Валидация данных
        if (!name || !phone || !service || !date) {
            return res.status(400).json({ 
                error: 'Заполните все обязательные поля' 
            });
        }
        
        // Проверка даты
        const bookingDate = new Date(date);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        
        if (bookingDate < tomorrow) {
            return res.status(400).json({ 
                error: 'Дата записи должна быть не раньше завтрашнего дня' 
            });
        }
        
        // Создание записи
        const booking = {
            id: bookingId++,
            name: name.trim(),
            phone: phone.trim(),
            service: service.trim(),
            date: date,
            comment: comment?.trim() || '',
            createdAt: new Date().toISOString(),
            status: 'новая'
        };
        
        bookings.push(booking);
        
        console.log('Новая запись:', booking);
        
        res.status(201).json({ 
            message: 'Заявка успешно отправлена!',
            bookingId: booking.id
        });
        
    } catch (error) {
        console.error('Ошибка при создании записи:', error);
        res.status(500).json({ 
            error: 'Внутренняя ошибка сервера' 
        });
    }
});

// Получить все записи (для администрирования)
app.get('/api/bookings', (req, res) => {
    res.json(bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

// Получить конкретную запись
app.get('/api/bookings/:id', (req, res) => {
    const booking = bookings.find(b => b.id === parseInt(req.params.id));
    
    if (!booking) {
        return res.status(404).json({ error: 'Запись не найдена' });
    }
    
    res.json(booking);
});

// Обновить статус записи
app.put('/api/bookings/:id', (req, res) => {
    const booking = bookings.find(b => b.id === parseInt(req.params.id));
    
    if (!booking) {
        return res.status(404).json({ error: 'Запись не найдена' });
    }
    
    const { status } = req.body;
    if (status) {
        booking.status = status;
        booking.updatedAt = new Date().toISOString();
    }
    
    res.json(booking);
});

// Удалить запись
app.delete('/api/bookings/:id', (req, res) => {
    const index = bookings.findIndex(b => b.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ error: 'Запись не найдена' });
    }
    
    bookings.splice(index, 1);
    res.json({ message: 'Запись удалена' });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        bookingsCount: bookings.length
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Страница не найдена' });
});

// Error handler
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Сервер запущен на http://0.0.0.0:${PORT}`);
    console.log(`📋 Главная страница: http://0.0.0.0:${PORT}`);
    console.log(`📊 API статус: http://0.0.0.0:${PORT}/health`);
    console.log(`📝 Записи: http://0.0.0.0:${PORT}/api/bookings`);
});
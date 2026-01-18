-- Сброс AUTO_INCREMENT для таблицы user_entity
-- Используйте этот скрипт после очистки всех персонажей из БД

-- Проверяем текущее значение AUTO_INCREMENT
SELECT AUTO_INCREMENT 
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME = 'user_entity';

-- Сбрасываем AUTO_INCREMENT на 1
ALTER TABLE user_entity AUTO_INCREMENT = 1;

-- Проверяем что значение сброшено
SELECT AUTO_INCREMENT 
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = DATABASE() 
AND TABLE_NAME = 'user_entity';


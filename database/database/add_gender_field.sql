-- Добавление поля gender в таблицу user_entity
-- Дата: 2025-01-16

ALTER TABLE `user_entity` ADD COLUMN `gender` int NOT NULL DEFAULT 0 COMMENT 'Пол персонажа (0 - мужской, 1 - женский)' AFTER `age`;


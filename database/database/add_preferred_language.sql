-- Миграция: Добавление поля для сохранения предпочитаемого языка игрока
-- Дата: 2025-10-22
-- Описание: Добавляет колонку preferred_language в таблицу account_entity

ALTER TABLE `account_entity` 
ADD COLUMN `preferred_language` VARCHAR(10) NOT NULL DEFAULT 'ru' 
COMMENT 'Предпочитаемый язык интерфейса игрока';

-- Обновляем существующие записи, устанавливая русский язык по умолчанию
UPDATE `account_entity` SET `preferred_language` = 'ru' WHERE `preferred_language` IS NULL OR `preferred_language` = '';


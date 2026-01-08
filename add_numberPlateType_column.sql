-- Добавление колонки numberPlateType в таблицу vehicle_entity
-- Тип плашки номерного знака (кастомные плашки начинаются с ID 6)

ALTER TABLE `vehicle_entity` 
ADD COLUMN `numberPlateType` INT DEFAULT 6 
AFTER `number`;


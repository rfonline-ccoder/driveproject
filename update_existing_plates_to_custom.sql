-- Обновление существующих записей с стандартными плашками (0-5) на случайные кастомные (6+)
-- Этот скрипт обновляет все транспорты, у которых numberPlateType равен 0-5

UPDATE `vehicle_entity` 
SET `numberPlateType` = FLOOR(6 + RAND() * 93)  -- Случайное значение от 6 до 99 (White 2DGR)
WHERE `numberPlateType` BETWEEN 0 AND 5;


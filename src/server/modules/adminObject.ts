import { AdminObjectEntity } from "./typeorm/entities/adminObject";
import { User } from "./user";
import { system } from "./system";
import { saveEntity, removeEntity } from "./typeorm";

export class AdminObjectsManager {
    private static objects: Map<number, ObjectMp> = new Map();
    private static objectsData: Map<number, AdminObjectEntity> = new Map();
    private static previewObjects: Map<number, ObjectMp> = new Map(); // Объекты в режиме предварительного просмотра

    /**
     * Загружает все объекты из базы данных
     */
    static async loadAllObjects(): Promise<void> {
        try {
            const objects = await AdminObjectEntity.find({ where: { active: true } });
            
            for (const objData of objects) {
                await this.createObject(objData);
            }
            
            console.log(`[AdminObjects] Загружено ${objects.length} объектов`);
        } catch (error) {
            console.error('[AdminObjects] Ошибка загрузки объектов:', error);
        }
    }

    /**
     * Создает новый объект
     */
    static async createObject(data: AdminObjectEntity): Promise<ObjectMp | null> {
        try {
            // Проверяем, не существует ли уже объект с таким ID
            if (this.objects.has(data.id)) {
                return this.objects.get(data.id);
            }

            // Создаем объект в мире
            const object = mp.objects.new(mp.joaat(data.model), new mp.Vector3(data.x, data.y, data.z), {
                dimension: data.dimension,
                rotation: new mp.Vector3(data.rx, data.ry, data.rz)
            });

            if (!object) {
                console.error(`[AdminObjects] Не удалось создать объект ${data.model}`);
                return null;
            }

            // Сохраняем данные
            this.objects.set(data.id, object);
            this.objectsData.set(data.id, data);

            console.log(`[AdminObjects] Создан объект ID: ${data.id}, Модель: ${data.model}`);
            return object;
        } catch (error) {
            console.error('[AdminObjects] Ошибка создания объекта:', error);
            return null;
        }
    }

    /**
     * Создает новый объект через админ панель
     */
    static async createNewObject(
        player: PlayerMp, 
        name: string, 
        model: string, 
        x: number, 
        y: number, 
        z: number, 
        rx: number = 0, 
        ry: number = 0, 
        rz: number = 0
    ): Promise<boolean> {
        try {
            if (!player.user) return false;

            // Создаем запись в базе данных
            const objData = new AdminObjectEntity();
            objData.name = name;
            objData.model = model;
            objData.x = x;
            objData.y = y;
            objData.z = z;
            objData.rx = rx;
            objData.ry = ry;
            objData.rz = rz;
            objData.dimension = player.dimension;
            objData.adminId = player.user.id;
            objData.adminName = player.user.name;

            const savedData = await saveEntity(objData);
            
            // Создаем объект в мире
            const object = await this.createObject(savedData);
            
            if (object) {
                player.notify(`Объект "${name}" успешно создан!`, 'success');
                return true;
            } else {
                // Удаляем запись из БД если объект не создался
                await savedData.remove();
                player.notify('Ошибка создания объекта', 'error');
                return false;
            }
        } catch (error) {
            console.error('[AdminObjects] Ошибка создания нового объекта:', error);
            player.notify('Ошибка создания объекта', 'error');
            return false;
        }
    }

    /**
     * Удаляет объект
     */
    static async removeObject(player: PlayerMp, objectId: number): Promise<boolean> {
        try {
            if (!player.user) return false;

            const objData = this.objectsData.get(objectId);
            if (!objData) {
                player.notify('Объект не найден', 'error');
                return false;
            }

            // Удаляем объект из мира
            const object = this.objects.get(objectId);
            if (object && mp.objects.exists(object)) {
                object.destroy();
            }

            // Удаляем из памяти
            this.objects.delete(objectId);
            this.objectsData.delete(objectId);

            // Удаляем из базы данных
            await removeEntity(objData);

            player.notify(`Объект "${objData.name}" удален`, 'success');
            return true;
        } catch (error) {
            console.error('[AdminObjects] Ошибка удаления объекта:', error);
            player.notify('Ошибка удаления объекта', 'error');
            return false;
        }
    }

    /**
     * Получает ближайший объект к игроку
     */
    static getNearestObject(player: PlayerMp, maxDistance: number = 5): { id: number, distance: number, data: AdminObjectEntity } | null {
        let nearest = null;
        let minDistance = maxDistance;

        for (const [id, data] of this.objectsData) {
            const distance = system.distanceToPos(player.position, new mp.Vector3(data.x, data.y, data.z));
            if (distance < minDistance) {
                nearest = { id, distance, data };
                minDistance = distance;
            }
        }

        return nearest;
    }

    /**
     * Получает все объекты в радиусе
     */
    static getObjectsInRadius(player: PlayerMp, radius: number = 10): Array<{ id: number, distance: number, data: AdminObjectEntity }> {
        const objects: Array<{ id: number, distance: number, data: AdminObjectEntity }> = [];

        for (const [id, data] of this.objectsData) {
            const distance = system.distanceToPos(player.position, new mp.Vector3(data.x, data.y, data.z));
            if (distance <= radius) {
                objects.push({ id, distance, data });
            }
        }

        return objects.sort((a, b) => a.distance - b.distance);
    }

    /**
     * Перемещает объект
     */
    static async moveObject(player: PlayerMp, objectId: number, x: number, y: number, z: number, rx: number = 0, ry: number = 0, rz: number = 0): Promise<boolean> {
        try {
            if (!player.user) return false;

            const objData = this.objectsData.get(objectId);
            if (!objData) {
                player.notify('Объект не найден', 'error');
                return false;
            }

            // Обновляем данные в базе
            objData.x = x;
            objData.y = y;
            objData.z = z;
            objData.rx = rx;
            objData.ry = ry;
            objData.rz = rz;
            await saveEntity(objData);

            // Обновляем объект в мире
            const object = this.objects.get(objectId);
            if (object && mp.objects.exists(object)) {
                object.position = new mp.Vector3(x, y, z);
                object.rotation = new mp.Vector3(rx, ry, rz);
            }

            player.notify(`Объект "${objData.name}" перемещен`, 'success');
            return true;
        } catch (error) {
            console.error('[AdminObjects] Ошибка перемещения объекта:', error);
            player.notify('Ошибка перемещения объекта', 'error');
            return false;
        }
    }

    /**
     * Получает список всех объектов
     */
    static getAllObjects(): Array<{ id: number, data: AdminObjectEntity }> {
        const objects: Array<{ id: number, data: AdminObjectEntity }> = [];
        
        for (const [id, data] of this.objectsData) {
            objects.push({ id, data });
        }

        return objects;
    }

    /**
     * Создает объект в режиме предварительного просмотра
     */
    static createPreviewObject(player: PlayerMp, name: string, model: string): ObjectMp | null {
        try {
            console.log(`[AdminObjects] createPreviewObject вызвана: player=${player.name}, name="${name}", model="${model}"`);
            
            if (!player.user) {
                console.log('[AdminObjects] Игрок не найден');
                return null;
            }

            // Удаляем предыдущий объект предварительного просмотра для этого игрока
            this.removePreviewObject(player);

            const pos = player.position;
            const heading = player.heading;
            
            console.log(`[AdminObjects] Позиция игрока: x=${pos.x}, y=${pos.y}, z=${pos.z}, heading=${heading}`);

            // Получаем хеш модели (на сервере используем mp.joaat)
            const modelHash = mp.joaat(model);
            console.log(`[AdminObjects] Хеш модели "${model}": ${modelHash}`);
            
            // Простая проверка модели
            if (modelHash === 0) {
                console.log(`[AdminObjects] Неверная модель "${model}"`);
                player.notify(`Модель "${model}" не найдена`, 'error');
                return null;
            }

            // Создаем объект в мире
            console.log(`[AdminObjects] Создаем объект с моделью ${modelHash}`);
            const object = mp.objects.new(modelHash, new mp.Vector3(pos.x, pos.y, pos.z), {
                dimension: player.dimension
            });
            
            // Устанавливаем поворот отдельно
            if (object && mp.objects.exists(object)) {
                object.rotation = new mp.Vector3(0, 0, heading);
            }

            if (!object || !mp.objects.exists(object)) {
                console.log(`[AdminObjects] Не удалось создать объект с моделью "${model}"`);
                player.notify('Не удалось создать объект предварительного просмотра', 'error');
                return null;
            }

            console.log(`[AdminObjects] Объект создан успешно, ID: ${object.id}`);

            // Сохраняем объект предварительного просмотра
            this.previewObjects.set(player.user.id, object);

            player.notify(`Объект "${name}" создан в режиме предварительного просмотра. Используйте команды для управления.`, 'success');
            player.notify('Команды: /objectmove [x] [y] [z] [rx] [ry] [rz] - переместить, /objectsave - сохранить, /objectcancel - отменить', 'info');

            return object;
        } catch (error) {
            console.error('[AdminObjects] Ошибка создания объекта предварительного просмотра:', error);
            player.notify('Ошибка создания объекта предварительного просмотра', 'error');
            return null;
        }
    }

    /**
     * Перемещает объект предварительного просмотра
     */
    static movePreviewObject(player: PlayerMp, x: number, y: number, z: number, rx: number = 0, ry: number = 0, rz: number = 0): boolean {
        try {
            if (!player.user) return false;

            const object = this.previewObjects.get(player.user.id);
            if (!object || !mp.objects.exists(object)) {
                player.notify('Объект предварительного просмотра не найден', 'error');
                return false;
            }

            // Обновляем позицию и поворот объекта
            object.position = new mp.Vector3(x, y, z);
            object.rotation = new mp.Vector3(rx, ry, rz);

            player.notify(`Объект перемещен в позицию: ${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)}`, 'success');
            return true;
        } catch (error) {
            console.error('[AdminObjects] Ошибка перемещения объекта предварительного просмотра:', error);
            player.notify('Ошибка перемещения объекта', 'error');
            return false;
        }
    }

    /**
     * Сохраняет объект предварительного просмотра
     */
    static async savePreviewObject(player: PlayerMp, name: string, model: string): Promise<boolean> {
        try {
            if (!player.user) return false;

            const object = this.previewObjects.get(player.user.id);
            if (!object || !mp.objects.exists(object)) {
                player.notify('Объект предварительного просмотра не найден', 'error');
                return false;
            }

            const pos = object.position;
            const rot = object.rotation;

            // Создаем запись в базе данных
            const objData = new AdminObjectEntity();
            objData.name = name;
            objData.model = model;
            objData.x = pos.x;
            objData.y = pos.y;
            objData.z = pos.z;
            objData.rx = rot.x;
            objData.ry = rot.y;
            objData.rz = rot.z;
            objData.dimension = player.dimension;
            objData.adminId = player.user.id;
            objData.adminName = player.user.name;

            const savedData = await saveEntity(objData);

            // Перемещаем объект из предварительного просмотра в постоянные объекты
            this.previewObjects.delete(player.user.id);
            this.objects.set(savedData.id, object);
            this.objectsData.set(savedData.id, savedData);

            player.notify(`Объект "${name}" успешно сохранен!`, 'success');
            return true;
        } catch (error) {
            console.error('[AdminObjects] Ошибка сохранения объекта предварительного просмотра:', error);
            player.notify('Ошибка сохранения объекта', 'error');
            return false;
        }
    }

    /**
     * Удаляет объект предварительного просмотра
     */
    static removePreviewObject(player: PlayerMp): boolean {
        try {
            if (!player.user) return false;

            const object = this.previewObjects.get(player.user.id);
            if (object && mp.objects.exists(object)) {
                object.destroy();
            }

            this.previewObjects.delete(player.user.id);
            return true;
        } catch (error) {
            console.error('[AdminObjects] Ошибка удаления объекта предварительного просмотра:', error);
            return false;
        }
    }

    /**
     * Очищает все объекты
     */
    static async clearAllObjects(player: PlayerMp): Promise<boolean> {
        try {
            if (!player.user) return false;

            // Удаляем все объекты из мира
            for (const [id, object] of this.objects) {
                if (object && mp.objects.exists(object)) {
                    object.destroy();
                }
            }

            // Очищаем память
            this.objects.clear();
            this.objectsData.clear();

            // Удаляем все записи из базы данных
            await AdminObjectEntity.clear();

            player.notify('Все объекты удалены', 'success');
            return true;
        } catch (error) {
            console.error('[AdminObjects] Ошибка очистки объектов:', error);
            player.notify('Ошибка очистки объектов', 'error');
            return false;
        }
    }
}
import {BaseEntity, Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity("admin_object_entity")
export class AdminObjectEntity extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    /** Название объекта */
    @Column({ type: "varchar", length: 100 })
    name: string;

    /** Модель объекта */
    @Column({ type: "varchar", length: 100 })
    model: string;

    /** Координата X */
    @Column({ type: "float" })
    x: number;

    /** Координата Y */
    @Column({ type: "float" })
    y: number;

    /** Координата Z */
    @Column({ type: "float" })
    z: number;

    /** Угол поворота X */
    @Column({ type: "float", default: 0 })
    rx: number;

    /** Угол поворота Y */
    @Column({ type: "float", default: 0 })
    ry: number;

    /** Угол поворота Z */
    @Column({ type: "float", default: 0 })
    rz: number;

    /** Измерение */
    @Column({ type: "int", default: 0 })
    dimension: number;

    /** ID администратора, который создал объект */
    @Column({ type: "int" })
    adminId: number;

    /** Имя администратора, который создал объект */
    @Column({ type: "varchar", length: 100 })
    adminName: string;

    /** Время создания */
    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    createdAt: Date;

    /** Дополнительные параметры объекта */
    @Column({ type: "varchar", length: 1024, default: "{}" })
    extra: string;

    /** Активен ли объект */
    @Column({ type: "boolean", default: true })
    active: boolean;
}
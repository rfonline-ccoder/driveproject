import {BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn, RelationId} from "typeorm";


@Entity()
export class ContainerRateEntity extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number;
    /** Номер контейнера */
    @Column({ default: 0 })
    containerID:number;
    /** чел который поставил бабки */
    @Column({ default: 0 })
    playerID:number;
    /** Сумма ставки */
    @Column({ default: null})
    rate:number;
    
}


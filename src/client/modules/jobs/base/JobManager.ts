import { CustomEvent } from "../../custom.event";
import { jobData, JobId, jobPointTaskPointItem, TaskItem0, TaskItem1, TaskItem2, getJobData } from "../../../../shared/jobs";
import { system } from "../../system";
import { colshapeHandle, colshapes } from "../../checkpoints";
import { user } from "../../user";
import { MinigamePlay } from "../../minigame";//заправка

// Базовый класс для управления работами
export class JobManager {
    protected currentJob: jobData;
    protected currentTask: TaskItem0 | TaskItem1 | TaskItem2;
    protected currentPoint: jobPointTaskPointItem;
    protected currentKey: string;
    
    protected shape: colshapeHandle;
    protected blip: BlipMp;
    
    protected shouldPlayAnimation: boolean = false;
    protected isPlayingJobAnimation: boolean = false;
    
    /** Выполняет ли игрок сейчас какую то работу */
    public doJobNow: boolean = false;
    
    constructor() {
        CustomEvent.registerServer('job:start', this.startJob.bind(this));
        CustomEvent.registerServer('job:stop', this.stopJob.bind(this));
    }
    
    protected startJob(job: JobId, task: number, key: string): void {
        this.clearJob();
        this.currentJob = getJobData(job);
        this.currentTask = this.currentJob.tasks[task];
        this.currentKey = key;                   
        this.generateTask();
    }
    
    protected stopJob(): void {
        this.clearJob();
        this.currentJob = null;
        this.currentTask = null;
        this.currentKey = null;
    }
    
    protected clearJob(): void {
        if (this.shape) this.shape.destroy();
        this.shape = null;
        
        if (this.blip && mp.blips.exists(this.blip)) this.blip.destroy();
        this.blip = null;
        
        this.shouldPlayAnimation = false;
        this.isPlayingJobAnimation = false;
    }
    
    protected playJobAnimation(): void {
        if (!this.currentPoint || !this.currentPoint.task) return;
        
        const player = mp.players.local;
        
        if (player.vehicle || player.getHealth() <= 0) return;
        
        if (typeof this.currentPoint.task === "string") {
            user.playScenario(this.currentPoint.task, this.currentPoint.x, this.currentPoint.y, this.currentPoint.z, this.currentPoint.h, true);
        }
    }
    
    protected generateTask(): void {
        this.clearJob();
        
        if (this.currentTask.type === 2) {
            // Для заданий типа 2 (перенос груза) берем первую точку
            this.currentPoint = (this.currentTask as TaskItem2).points[0];
        } else if (this.currentTask.type === 0) {
            // Для заданий типа 0 берем случайную точку из points
            let randomPoint = system.randomArrayElement((this.currentTask as TaskItem0).points);
            this.currentPoint = randomPoint;
        } else if (this.currentTask.type === 1) {
            // Для заданий типа 1 сначала берем случайную начальную точку
            this.handleType1Task();
            return;
        }
        
        let pos = new mp.Vector3(this.currentPoint.x, this.currentPoint.y, this.currentPoint.z);
                        
        this.shape = colshapes.new(pos, "", this.handleColshapeEnter.bind(this), {
            onenter: true
        });
    }
    
    protected async handleColshapeEnter(player: PlayerMp): Promise<void> {
        if (!this.currentJob) return;
        if (player.vehicle && !this.currentJob.allowVehicle) return user.notify('Покиньте транспорт', 'error');
        
        this.clearJob();
        this.doJobNow = true;
        
        if (this.currentPoint.entertext) user.notify(this.currentPoint.entertext);
        
        this.shouldPlayAnimation = true;
        this.isPlayingJobAnimation = true;
        
        this.playJobAnimation();
        
        if (this.currentPoint.time) await system.sleep(this.currentPoint.time * 1000);
        if (this.currentPoint.minigame && !(await MinigamePlay(this.currentPoint.minigame))) {
            setTimeout(() => {
                this.generateTask();
            }, 2000);
            this.shouldPlayAnimation = false;
            this.isPlayingJobAnimation = false;
            return user.stopAnim();
        }
        
        user.stopAnim();
        this.shouldPlayAnimation = false;
        this.isPlayingJobAnimation = false;
        
        if (this.currentPoint.successtext) user.notify(this.currentPoint.successtext, 'success');
        
        this.handleTaskCompletion();
    }
    
    protected handleTaskCompletion(): void {
        this.doJobNow = false;
        
        if (this.currentTask.type === 0) {
            CustomEvent.triggerServer('job:success', this.currentKey);
            setTimeout(() => {
                this.generateTask();
            }, 2000);
        } else if (this.currentTask.type === 1) {
            this.handleType1Task();
        }
    }
    
    protected handleType1Task(): void {
        // Для заданий типа 1 после первой точки берем случайную конечную точку
        let randomPoint = system.randomArrayElement((this.currentTask as TaskItem1).pointsEnd);
        this.currentPoint = randomPoint;
        
        let pos = new mp.Vector3(this.currentPoint.x, this.currentPoint.y, this.currentPoint.z);
                     
        this.shape = colshapes.new(pos, "", async (player) => {
            this.clearJob();
            this.doJobNow = true;
            
            if (this.currentPoint.entertext) user.notify(this.currentPoint.entertext);
            
            if (this.currentPoint.task) {
                if (typeof this.currentPoint.task === "string") {
                    user.playScenario(this.currentPoint.task, this.currentPoint.x, this.currentPoint.y, this.currentPoint.z, this.currentPoint.h, true);           
                }
            }
            
            if (this.currentPoint.time) await system.sleep(this.currentPoint.time * 1000);
            if (this.currentPoint.minigame && !(await MinigamePlay(this.currentPoint.minigame))) {
                setTimeout(() => {
                    this.generateTask();
                }, 2000);
                return user.stopAnim();
            }
            
            user.stopAnim();
            
            if (this.currentPoint.successtext) user.notify(this.currentPoint.successtext, 'success');
            
            this.doJobNow = false;
            CustomEvent.triggerServer('job:success', this.currentKey);
            
            setTimeout(() => {
                this.generateTask();
            }, 2000);
        }, {
            onenter: true
        });
    }
} 
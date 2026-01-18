import { CustomEvent } from "../custom.event";
import { getJobData, JobId, jobsList } from "../../../shared/jobs";
import { system } from "../system";
import { user } from "../user";
import { gui } from "../gui";
import { JobManager } from "./base/JobManager";
//import { PizzaJob } from "./pizza/PizzaJob";
//import { GruzJob } from "./gruz/GruzJob";
//import { CleanerJob } from "./cleaner/CleanerJob";
//import { UtilizatorJob } from "./utilizator/UtilizatorJob";
//import { TouristBusJob } from "./touristbus/TouristBusJob";
import { MasterJob } from "./master/MasterJob";
import { ZapravkaJob } from "./zapravka/ZapravkaJob";

export class JobsManager {
    private static instance: JobsManager;
    private jobManagers: Map<JobId, JobManager> = new Map();
    private currentJob: JobId = null;
    
    private constructor() {
        CustomEvent.registerServer('job:start', this.handleJobStart.bind(this));
        CustomEvent.registerServer('job:stop', this.handleJobStop.bind(this));
        CustomEvent.registerServer('job:data', this.handleJobData.bind(this));
        
        this.createJobBlips();
        
        this.initializeJobManagers();
    }
    
    public static getInstance(): JobsManager {
        if (!JobsManager.instance) {
            JobsManager.instance = new JobsManager();
        }
        return JobsManager.instance;
    }
    
    private initializeJobManagers(): void {
        // Создаем менеджеры для специализированных работ
        //this.jobManagers.set("pizza", new PizzaJob());
        //this.jobManagers.set("gruz", new GruzJob());
       // this.jobManagers.set("cleaner", new CleanerJob());
       // this.jobManagers.set("utilizator", new UtilizatorJob());
       // this.jobManagers.set("touristbus", new TouristBusJob());
        this.jobManagers.set("master", new MasterJob());
        this.jobManagers.set("zapravka", new ZapravkaJob());
        
        // Для остальных работ используем базовый менеджер
        jobsList.forEach(job => {
            if (!this.jobManagers.has(job.id)) {
                //this.jobManagers.set(job.id, new JobManager());
            }
        });
    }
    
    private createJobBlips(): void {
        jobsList.forEach(item => {
            if (typeof item.icon === "number" && typeof item.icon_color === "number") {
                const pos = new mp.Vector3(item.pos.x, item.pos.y, item.pos.z);
                system.createBlip(item.icon, item.icon_color, pos, item.name);
            }
        });
    }
    
    private handleJobStart(job: JobId, task: number, key: string): void {
        
        if (this.currentJob) {
            this.handleJobStop();
        }
        
        this.currentJob = job;
        
       
        const jobManager = this.jobManagers.get(job);
        if (jobManager) {          
        }
    }
    
    
    private handleJobStop(): void {
        if (!this.currentJob) return;
        
        
        const jobManager = this.jobManagers.get(this.currentJob);
        if (jobManager) {
            CustomEvent.triggerServer('job:stop');
        }
             
        this.currentJob = null;
    }
     
    private handleJobData(job: JobId, myjob: JobId, task: number, exp: number, clotheneed: boolean, clothe: boolean): void {
        gui.setGui('workselect');
        CustomEvent.triggerCef('job:data', job, myjob, task, exp, clotheneed, clothe);
    }
    
    public isDoingJob(): boolean {
        if (!this.currentJob) return false;
        
        const jobManager = this.jobManagers.get(this.currentJob);
        return jobManager ? jobManager.doJobNow : false;
    }
}

export const jobsManager = JobsManager.getInstance(); 
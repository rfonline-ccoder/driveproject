// Editor module
import { user } from "./user";

export function editAccess(): boolean {
    return user.hasPermission('admin:editor:access');
}

export function runEditor(): void {
    console.log('Editor started');
}

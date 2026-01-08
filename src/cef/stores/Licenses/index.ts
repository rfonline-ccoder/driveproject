import WebStore from "../../../shared/WebStore";
import {action, makeObservable, observable} from "mobx";
import {ILicenceGetDataStore} from '../../../shared/licence';

export default class LicensesStore extends WebStore {
    items: ILicenceGetDataStore[] = [];
    
    constructor() {
        super();

        makeObservable(this, {
            items: observable,
            setState: action.bound,
            addLicense: action.bound,
            removeLicense: action.bound
        })
    }

    addLicense(license: ILicenceGetDataStore) {
        const existingIndex = this.items.findIndex(item => item.code === license.code);
        if (existingIndex === -1) {
            this.items.push(license);
        }
    }

    removeLicense(code: string) {
        const index = this.items.findIndex(item => item.code === code);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }

    clearAll() {
        this.items = [];
    }
}
import LicensesStore from "./index";
import {ILicenceGetDataStore} from '../../../shared/licence';

export default {
    'license:show': (store: LicensesStore, data: ILicenceGetDataStore) => {
        store.addLicense(data);
    },
    
    'license:hide': (store: LicensesStore, code: string) => {
        store.removeLicense(code);
    },
    
    'license:clear': (store: LicensesStore) => {
        store.clearAll();
    }
}
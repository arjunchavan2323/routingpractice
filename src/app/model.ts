import { Observable } from "rxjs";




export interface iproduct{
     pname: string;
 canreturn:number,
    pid: number;
    pstatus: ienum;
}



export enum ienum{
    inprogress='inprogress',
    dicepatch='dicepatch',
    deliver='deliver'
}

export interface iCanDeactivate{
    CanDeactivate():boolean|Promise <boolean> |Observable<boolean>
}
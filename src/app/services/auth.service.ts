import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Subscription } from 'rxjs';
import {NbComponentStatus,NbGlobalLogicalPosition,NbIconConfig,NbToastRef,NbToastrService } from '@nebular/theme';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  subscription: Subscription | null = null;

  constructor(private auth:ApiService,private toastrService: NbToastrService) { }
  
  
  logicalPositions = NbGlobalLogicalPosition;


  showToast(message:string,status:NbComponentStatus,title?:string): NbToastRef {
    const iconConfig: NbIconConfig = { icon: "alert-triangle-outline", pack: 'eva' }
    return this.toastrService.show( message,title?title:"Error",{hasIcon:true,icon:iconConfig,duplicatesBehaviour:"all", position:this.logicalPositions.BOTTOM_END,duration:0,destroyByClick:true,preventDuplicates:true,status});
    
  }

}

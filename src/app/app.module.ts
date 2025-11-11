import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ApiService } from './services/api.service';
import { CookieService } from 'ngx-cookie-service';
import { environment } from 'src/environments/environment';
import { HttpClientJsonpModule, HttpClientModule } from '@angular/common/http';
import { RegisterFormComponent } from './components/register-form/register-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthComponent } from './components/auth/auth.component';
import { NbActionsModule, NbButtonGroupModule, NbContextMenuModule, NbDatepickerModule, NbDialogModule, NbFormFieldModule, NbIconModule, NbListModule, NbSelectModule, NbSpinnerModule, NbThemeModule, NbTooltipModule, NbTreeGridModule, NbWindowModule } from '@nebular/theme';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { NbAlertModule, NbButtonModule, NbCardModule, NbChatModule, NbInputModule, NbLayoutModule, NbMenuModule, NbToastrModule, NbUserModule } from '@nebular/theme';
import { LoginFormComponent } from './components/login-form/login-form.component';
import { VerificateAccountComponent } from './components/verificate-account/verificate-account.component';
import { ExtraStepsComponent } from './components/extra-steps/extra-steps.component';
import { AuthService } from './services/auth.service';
import { CardsDialogComponent } from './components/cards-dialog/cards-dialog.component';
import { SuccessComponent } from './components/success/success.component';

const config = { url: environment.apiUrl};

@NgModule({
  declarations: [
    AppComponent,
    RegisterFormComponent,
    LoginFormComponent,
    AuthComponent,
    VerificateAccountComponent,
    ExtraStepsComponent,
    CardsDialogComponent,
    SuccessComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientJsonpModule,
    HttpClientModule,
    ReactiveFormsModule,
    NbThemeModule.forRoot({ name: 'dark' }),
    NbEvaIconsModule,
    NbLayoutModule,
    NbCardModule,
    NbInputModule,
    NbButtonModule,
    NbDialogModule.forRoot(),
    NbToastrModule.forRoot(),
    NbMenuModule,
    NbChatModule,
    NbAlertModule,
    NbUserModule,
    NbIconModule,
    NbFormFieldModule,
    NbToastrModule.forRoot(),
    NbDatepickerModule.forRoot(),
    NbAlertModule,
    NbSelectModule,
    NbSpinnerModule,
    NbUserModule,
    NbButtonGroupModule,
    NbTreeGridModule,
    NbListModule,
    NbActionsModule,
    NbContextMenuModule,
    NbMenuModule.forRoot(),
    NbWindowModule.forRoot(),

    NbTooltipModule
  ],
  providers: [ApiService,AuthService,CookieService],
  bootstrap: [AppComponent]
})
export class AppModule { }


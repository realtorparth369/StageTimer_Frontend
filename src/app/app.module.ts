import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TimezoneComponent } from './components/timezone/timezone.component';
import { SimpleTimerComponent } from './components/simple-timer/simple-timer.component';
import { ForCheckOnlyComponent } from './components/for-check-only/for-check-only.component';
import { DynamicSimpleTimerComponent } from './components/dynamic-simple-timer/dynamic-simple-timer.component';
import { DynamicTimezoneTimerComponent } from './components/dynamic-timezone-timer/dynamic-timezone-timer.component';
import { DatetimeToDurationComponent } from './components/datetime-to-duration/datetime-to-duration.component';
import { RegistrationComponent } from './components/auth/registration/registration.component';
import { LoginComponent } from './components/auth/login/login.component';

@NgModule({
  declarations: [
    AppComponent,
    TimezoneComponent,
    SimpleTimerComponent,
    ForCheckOnlyComponent,
    DynamicSimpleTimerComponent,
    DynamicTimezoneTimerComponent,
    DatetimeToDurationComponent,
    RegistrationComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

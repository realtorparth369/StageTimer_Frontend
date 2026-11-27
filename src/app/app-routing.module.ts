import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TimezoneComponent } from './components/timezone/timezone.component';
import { SimpleTimerComponent } from './components/simple-timer/simple-timer.component';
import { ForCheckOnlyComponent } from './components/for-check-only/for-check-only.component';
import { DynamicSimpleTimerComponent } from './components/dynamic-simple-timer/dynamic-simple-timer.component';
import { DynamicTimezoneTimerComponent } from './components/dynamic-timezone-timer/dynamic-timezone-timer.component';
import { DatetimeToDurationComponent } from './components/datetime-to-duration/datetime-to-duration.component';
import { RegistrationComponent } from './components/auth/registration/registration.component';

const routes: Routes = [
  { path: '', redirectTo: '/timer', pathMatch: 'full' },
  { path: 'timer', component: SimpleTimerComponent },
  { path: 'timezone', component: TimezoneComponent },
  { path: 'forcheckonly', component: ForCheckOnlyComponent },
  { path: 'dynamictimer', component: DynamicSimpleTimerComponent },
  { path: 'dynamicTimezonetimer', component: DynamicTimezoneTimerComponent },
  { path: 'datetimetoduration', component: DatetimeToDurationComponent },
  { path: 'register', component: RegistrationComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

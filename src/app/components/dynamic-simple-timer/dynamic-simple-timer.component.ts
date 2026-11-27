import { Component, OnInit } from '@angular/core';
import * as moment from 'moment-timezone';

interface Timer {
  hours: number;
  minute: number;
  second: number;
  blackoutshow: string;
  blackoutbuttonshow: boolean;
  timerDuration: number;
  remainingTime: number;
  initialRemainingTime: number;
  timerInterval: any;
  color: string;
  timerRunning: boolean;
  isBlinking: boolean;
  isBlinkingMessage: boolean;
  checkboxValueBold: boolean;
  checkboxValueUpperCase: boolean;
  showMessage: boolean;
  link: boolean;
}



interface Timer2 {
  startDateTime: string;
  endDateTime: string;
  timeRemaining: string;
  timerInterval: any;
  paused: boolean;
  remainingTimeOnPause: number;
  color: string;
  isBlinking: boolean;
  link: boolean;
  hide: string;
}


interface Timer3 {
  startTime: string;
  durationHours: number;
  durationMinutes: number;
  durationSeconds: number;
  initialRemainingTime: number;
  endTime: string;
  remainingTime: number;
  timerInterval: any;
  timerStyle: string;
  timerRunning: boolean;
  link: boolean;
}

@Component({
  selector: 'app-dynamic-simple-timer',
  templateUrl: './dynamic-simple-timer.component.html',
  styleUrls: ['./dynamic-simple-timer.component.css']
})
export class DynamicSimpleTimerComponent implements OnInit {
  constructor() { }

  timezones: string[] = moment.tz.names();
  selectedTimezone: string; // Default to UTC
  // = 'Asia/Calcutta'
  currentTime: string;

  // ngOnInit() {
  //     this.updateTime();
  //     setInterval(() => {
  //         this.updateTime();
  //     }, 1000); // Update every second
  // }

  

  public customMessage;
  public customMessageColor;
  public customMessageBold;
  public customMessageUppercase;

  showMessage: boolean = false;
  messageBoxes: any[] = [];
  addMessageBox() {
    this.messageBoxes.push({
      message: '',
      textColor: 'white',
      isBold: false,
      isUppercase: false
    });
  }


  
  removeMessageBox(index: number) {
    this.messageBoxes.splice(index, 1);
    if (this.messageBoxes.length == 0) {
      this.showMessage = false;
    } if (!this.messageBoxes[index]) {
      this.showMessage = false;
    } else {
      this.showMessage = true;
    }
  }

  getStyle(messageBox: any) {
    let style = {
      'color': messageBox.textColor,
      'font-weight': messageBox.isBold ? 'bold' : 'normal',
      'text-transform': messageBox.isUppercase ? 'uppercase' : 'none'
    };
    return style;
  }

  show(index: number) {
    console.log(this.messageBoxes[index])
    if (this.messageBoxes[index].message) {
      this.customMessage = this.messageBoxes[index].message;
    }
    if (this.messageBoxes[index].isBold === true) {
      this.customMessageBold = 'bold';
    }
    if (this.messageBoxes[index].isBold === false) {
      this.customMessageBold = 'normal';
    }
    if (this.messageBoxes[index].isUppercase === true) {
      this.customMessageUppercase = 'uppercase';
    }
    if (this.messageBoxes[index].isUppercase === false) {
      this.customMessageUppercase = 'none';
    }
    this.customMessageColor = this.messageBoxes[index].textColor;
    if (this.messageBoxes == null) {
      this.showMessage = false;
    } else {
      this.showMessage = true;
    }
  }


  public blackoutshow;
  public blackoutbuttonshow: boolean = false;

  blackout(){
    this.blackoutshow = 'none';
    this.blackoutbuttonshow = true;
  }
  unblackout(){
    this.blackoutshow = 'block';
    this.blackoutbuttonshow = false;
  }

  


  ngOnInit() {
    // this.resetTimer(timer:Timer);
    this.selectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    this.updateTime();
    setInterval(() => {
      this.updateTime();
    }, 1000); // Update every second
  }


  updateTime() {
    this.currentTime = moment().tz(this.selectedTimezone).format('YYYY-MM-DD HH:mm:ss');
  }



  timers: Timer[] = [];
  linkedTimerIndex: number = null;
  linkedTimerIndex2: number = null;


  // link: boolean = false;

  linking(index, timer: Timer) {
    this.linkedTimerIndex = Number(index)
    // console.log(this.timers[index])
    timer.link = true;
  }

  unlinking(index, timer: Timer) {
    this.linkedTimerIndex = null
    timer.link = false;
  }

  addTimer(): void {
    this.timers.push({
      hours: 0,
      minute: 0,
      second: 0,
      blackoutshow: null,
      blackoutbuttonshow: false,
      timerDuration: null,
      remainingTime: 0,
      initialRemainingTime: 0,
      timerInterval: null,
      color: 'green',
      timerRunning: false,
      isBlinking: false,
      isBlinkingMessage: false,
      checkboxValueBold: false,
      checkboxValueUpperCase: false,
      showMessage: false,
      link: false
    });
  }


  deleteTimer(index: number) {
    if (confirm('Are you sure you want to delete this timer?')) {
      this.timers.splice(index, 1);
    }
  }

  startTimer(timer: Timer) {
    timer.timerDuration = timer.hours * 60 * 60 + timer.minute * 60 + timer.second;
    if (!timer.timerRunning) {
      if (timer.remainingTime === 0) {
        timer.remainingTime = timer.timerDuration;
      }
      timer.timerInterval = setInterval(() => {
        if (!timer.timerRunning) return;
        timer.remainingTime--;
        if (timer.remainingTime <= 10) {
          timer.isBlinking = true;
        } else {
          timer.isBlinking = false;
        }
        if (timer.remainingTime <= 30) {
          timer.color = 'red';

        } else if (timer.remainingTime <= 60) {
          timer.color = 'orange';
        }
        if (timer.remainingTime === 0) { // If timer is complete
          this.startLinkedTimer(timer); // Start the linked timer
        }
      }, 1000);
      timer.timerRunning = true;
      // this.linkedTimerIndex === null
    }
  }


  startLinkedTimer(timer: Timer): void {
    console.log("Start Linked Timer")
    // if (this.linkedTimerIndex !== null && this.timers.length > 0 && this.linkedTimerIndex < this.timers.length - 1) {
    if (this.linkedTimerIndex !== null) {
      console.log("Start Linked Timer Inside Loop")
      // console.log(timer)
      console.log(this.linkedTimerIndex)
      const linkedTimer = this.timers[this.linkedTimerIndex];
      this.startTimer(linkedTimer);

      // this.linkedTimerIndex === null
    }
    // this.startTimer(this.timers[this.linkedTimerIndex + 1]);
    // }
  }



  pauseTimer(timer: Timer) {
    if (timer.timerRunning) {
      clearInterval(timer.timerInterval);
      timer.timerRunning = false;
      timer.initialRemainingTime = timer.remainingTime;
    }
  }

  resumeTimer(timer: Timer) {
    if (!timer.timerRunning && timer.initialRemainingTime !== 0) {
      timer.remainingTime = timer.initialRemainingTime;
      this.startTimer(timer);
    }
  }
  resetTimer(timer: Timer) {
    clearInterval(timer.timerInterval);
    timer.remainingTime = 0;
    timer.initialRemainingTime = 0;
    timer.color = 'green';
    timer.timerRunning = false;
    timer.isBlinking = false;
  }


  formatTime(seconds: number): string {
    if (seconds >= 0) {
      const hours: number = Math.floor(seconds / 3600);
      const minutes: number = Math.floor((seconds % 3600) / 60);
      const secs: number = seconds % 60;
      return `${this.padNumber(hours)}:${this.padNumber(minutes)}:${this.padNumber(secs)}`;
    }
    // this.linkedTimerIndex === null;
    if (seconds < 0) {
      if (this.linkedTimerIndex === null) {
        const isNegative = seconds < 0;
        seconds = Math.abs(seconds);
        const hours: number = Math.floor(seconds / 3600);
        const mins: number = Math.floor((seconds % 3600) / 60);
        const secs: number = seconds % 60;
        const formattedHours = hours < 10 ? `0${hours}` : hours;
        const formattedMins = mins < 10 ? `0${mins}` : mins;
        const formattedSecs = secs < 10 ? `0${secs}` : secs;
        return isNegative ? `-${formattedHours}:${formattedMins}:${formattedSecs}` : `${formattedHours}:${formattedMins}:${formattedSecs}`;
      }

    }
  }

  padNumber(num: number): string {
    return num < 10 ? '0' + num : '' + num;
  }

  startBlinkFor5Seconds(timer: Timer) {
    timer.isBlinking = true;
    setTimeout(() => {
      timer.isBlinking = false;
    }, 5000);
  }



  // SECOND TIMER FUNCTIONS
  
  timers2: Timer2[] = [];

  linking2(index, timer2: Timer2) {
    this.linkedTimerIndex2 = Number(index)
    // console.log(this.timers[index])
    timer2.link = true;
  }

  unlinking2(index, timer2: Timer2) {
    this.linkedTimerIndex2 = null
    timer2.link = false;
  }

  addTimerDateTime(): void {
    this.timers2.push({
      startDateTime: null,
      endDateTime: null,
      timeRemaining: null,
      timerInterval: null,
      paused: false,
      remainingTimeOnPause: 0,
      color: 'green',
      isBlinking: false,
      link: false,
      hide: null
    });
  }


  deleteTimer2(index: number) {
    if (confirm('Are you sure you want to delete this timer?')) {
      this.timers2.splice(index, 1);
    }
  }

  
  StartTimer2(timer2: Timer2): void {
    if (!timer2.startDateTime || !timer2.endDateTime) {
      return;
    }
    // this.calculateTimeDifference(timer);
    timer2.timerInterval = setInterval(() => {
      console.log("in")
      this.calculateTimeDifference(timer2);
    }, 1000);
  }

  
  scheduleTimer(timer2:Timer2): void {
    if (!timer2.startDateTime || !timer2.endDateTime) {
      return;
    }
    const startTime = new Date(timer2.startDateTime).getTime();
    const currentTime = new Date().getTime();
    const delay = Math.max(0, startTime - currentTime); // Ensure delay is not negative
    setTimeout(() => {
      this.StartTimer2(timer2);
    }, delay);
  }

  
  
  pauseTimer2(timer2: Timer2): void {
    clearInterval(timer2.timerInterval);
    timer2.timerInterval = null;
    timer2.paused = true;
    const currentTime = new Date().getTime();
    const endTime = new Date(timer2.endDateTime).getTime();
    timer2.remainingTimeOnPause = endTime - currentTime;
  }

  resumeTimer2(timer2: Timer2): void {
    if (timer2.paused && timer2.remainingTimeOnPause > 0) {
      const endTime = new Date(timer2.endDateTime).getTime();
      const currentTime = new Date().getTime();
      const remainingTime = timer2.remainingTimeOnPause;
      const startTime = endTime - remainingTime;
      timer2.startDateTime = new Date(startTime).toISOString().slice(0, -1);
      this.StartTimer2(timer2);
      timer2.paused = false;
    }
  }


  resetTimer2(timer2: Timer2): void {
    clearInterval(timer2.timerInterval);
    timer2.timerInterval = null;
    timer2.startDateTime = null;
    timer2.endDateTime = null;
    timer2.timeRemaining = null;
    timer2.paused = false;
    timer2.remainingTimeOnPause = 0;
  }

  startLinkedTimer2(timer2: Timer2): void {
    console.log("Start Linked Timer")
    // if (this.linkedTimerIndex !== null && this.timers.length > 0 && this.linkedTimerIndex < this.timers.length - 1) {
    if (this.linkedTimerIndex2 !== null) {
      console.log("Start Linked Timer Inside Loop")
      console.log(this.linkedTimerIndex2)
      const linkedTimer = this.timers2[this.linkedTimerIndex2];
      this.StartTimer2(linkedTimer);
    }
  }
  

  calculateTimeDifference(timer2: Timer2): void {
    const endTime = new Date(timer2.endDateTime).getTime();
    const currentTime = new Date().getTime();
    const remainingMilliseconds = endTime - currentTime;

    var remainingSeconds = Math.floor(remainingMilliseconds / 1000);
    // const hours = Math.floor(remainingSeconds / 3600);
    // const minutes = Math.floor((remainingSeconds % 3600) / 60);
    // const seconds = remainingSeconds % 60;

    if (remainingSeconds <= 10) {
      timer2.isBlinking = true;
    } else {
      timer2.isBlinking = false;
    }
    if (remainingSeconds <= 30) {
      timer2.color = 'red';

    } else if (remainingSeconds <= 60) {
      timer2.color = 'orange';
    }
    if (remainingSeconds === 0) { // If timer is complete
      this.startLinkedTimer2(timer2); // Start the linked timer
    }

    // if (remainingMilliseconds <= 0) {
    //   this.timeRemaining = `-${this.pad(Math.abs(hours))}:${this.pad(Math.abs(minutes))}:${this.pad(Math.abs(seconds))}`;
    // } else {
    //   this.timeRemaining = `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
    // }


    if (remainingSeconds >= 0) {
      const hours: number = Math.floor(remainingSeconds / 3600);
      const minutes: number = Math.floor((remainingSeconds % 3600) / 60);
      const secs: number = remainingSeconds % 60;
      timer2.timeRemaining = `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(secs)}`;
      // return `${this.padNumber(hours)}:${this.padNumber(minutes)}:${this.padNumber(secs)}`;
    }
    if (remainingSeconds < 0) {

      if (this.linkedTimerIndex2 === null) {
        const isNegative = remainingSeconds < 0;
        remainingSeconds = Math.abs(remainingSeconds);
        const hours: number = Math.floor(remainingSeconds / 3600);
        const mins: number = Math.floor((remainingSeconds % 3600) / 60);
        const secs: number = remainingSeconds % 60;
        const formattedHours = hours < 10 ? `0${hours}` : hours;
        const formattedMins = mins < 10 ? `0${mins}` : mins;
        const formattedSecs = secs < 10 ? `0${secs}` : secs;
        if (isNegative) {
          timer2.timeRemaining = `-${formattedHours}:${formattedMins}:${formattedSecs}`;
        } else {
          timer2.timeRemaining = `${formattedHours}:${formattedMins}:${formattedSecs}`;
        }
        // return isNegative ? `-${formattedHours}:${formattedMins}:${formattedSecs}` : `${formattedHours}:${formattedMins}:${formattedSecs}`;
      }else{
        timer2.hide = "none";
      }
    }
  }

  pad(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }



  
  timers3: Timer3[] = [];
  linkedTimerIndex3: number = null;

  
  addTimer3(): void {
    this.timers3.push({
      startTime: null,
      durationHours: 0,
      durationMinutes: 0,
      durationSeconds: 0,
      initialRemainingTime: 0,
      endTime: null,
      remainingTime: 0,
      timerInterval: null,
      timerStyle: 'green',
      timerRunning: false,
      link: false,
    });
  }

  
  linking3(index, timer3: Timer3) {
    this.linkedTimerIndex3 = Number(index)
    // console.log(this.timers[index])
    timer3.link = true;
  }

  unlinking3(index, timer3: Timer3) {
    this.linkedTimerIndex3 = null
    timer3.link = false;
  }


  deleteTimer3(index: number) {
    if (confirm('Are you sure you want to delete this timer?')) {
      this.timers3.splice(index, 1);
    }
  }


  

  startTimer3(timers3: Timer3) {
    const start = new Date(timers3.startTime).getTime();
    const durationMilliseconds = (timers3.durationHours * 3600 + timers3.durationMinutes * 60 + timers3.durationSeconds) * 1000;
    const end = start + durationMilliseconds;
    timers3.endTime = new Date(end).toISOString().slice(0, 16);
    if(timers3.remainingTime === 0){
      timers3.remainingTime = Math.floor(durationMilliseconds / 1000);
      timers3.timerInterval = setInterval(() => {
        if (!timers3.timerRunning) return;
        timers3.remainingTime -= 1;
        if (timers3.remainingTime <= 60) {
          timers3.timerStyle = 'orange';
        }
        if (timers3.remainingTime <= 30) {
          timers3.timerStyle = 'red';
        }
        if (timers3.remainingTime === 0) {
          console.log("00:00:00")
          this.startLinkedTimer3(timers3);
        }
      }, 1000);
      timers3.timerRunning = true;
    }else{
      // this.remainingTime = Math.floor(durationMilliseconds / 1000);
      timers3.timerInterval = setInterval(() => {
        if (!timers3.timerRunning) return;
        timers3.remainingTime -= 1;
        if (timers3.remainingTime <= 60) {
          timers3.timerStyle = 'orange';
        }
        if (timers3.remainingTime <= 30) {
          timers3.timerStyle = 'red';
        }
        if (timers3.remainingTime === 0) {
          console.log("00:00:00")
          this.startLinkedTimer3(timers3);
        }
      }, 1000);
      timers3.timerRunning = true;
    }

  }


  
  scheduleTimer3(timers3: Timer3): void {
    if (!timers3.startTime) {
      return;
    }
    const startTime22 = new Date(timers3.startTime).getTime();
    const currentTime = new Date().getTime();
    const delay = Math.max(0, startTime22 - currentTime); // Ensure delay is not negative
    setTimeout(() => {
      this.startTimer3(timers3);
    }, delay);
  }

  
  startLinkedTimer3(timer3: Timer3): void {
    console.log("Start Linked Timer")
    // if (this.linkedTimerIndex !== null && this.timers.length > 0 && this.linkedTimerIndex < this.timers.length - 1) {
    if (this.linkedTimerIndex3 !== null) {
      console.log("Start Linked Timer Inside Loop")
      console.log(this.linkedTimerIndex3)
      const linkedTimer = this.timers3[this.linkedTimerIndex3];
      this.startTimer3(linkedTimer);
    }
  }

  
  pauseTimer3(timers3 :Timer3) {
    if (timers3.timerRunning) {
      clearInterval(timers3.timerInterval);
      timers3.timerRunning = false;
      timers3.initialRemainingTime = timers3.remainingTime;
    }
  }

  
  resumeTimer3(timers3: Timer3) {
    if (!timers3.timerRunning && timers3.initialRemainingTime !== 0) {
      timers3.remainingTime = timers3.initialRemainingTime;
      this.startTimer3(timers3);
    }
  }

  resetTimer3(timers3 :Timer3) {
    clearInterval(timers3.timerInterval);
    timers3.remainingTime = 0;
    timers3.remainingTime = 0;
    timers3.timerStyle = 'green';
    // this.timerRunning = false;
    // this.isBlinking = false;
    timers3.durationHours =0;
    timers3.durationMinutes=0;
    timers3.durationSeconds=0;
  }
  
  formatTime3(seconds: number): string {
    if (seconds >= 0) {
      const hours: number = Math.floor(seconds / 3600);
      const minutes: number = Math.floor((seconds % 3600) / 60);
      const secs: number = seconds % 60;
      return `${this.padNumber3(hours)}:${this.padNumber3(minutes)}:${this.padNumber3(secs)}`;
    }
    if (seconds < 0) {
      
      if (this.linkedTimerIndex3 === null) {
      const isNegative = seconds < 0;
      seconds = Math.abs(seconds);
      const hours: number = Math.floor(seconds / 3600);
      const mins: number = Math.floor((seconds % 3600) / 60);
      const secs: number = seconds % 60;
      const formattedHours = hours < 10 ? `0${hours}` : hours;
      const formattedMins = mins < 10 ? `0${mins}` : mins;
      const formattedSecs = secs < 10 ? `0${secs}` : secs;
      return isNegative ? `-${formattedHours}:${formattedMins}:${formattedSecs}` : `${formattedHours}:${formattedMins}:${formattedSecs}`;
      }
    }
  }


  padNumber3(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }

}

import { Component, OnInit } from '@angular/core';

interface Timer {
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
  selector: 'app-datetime-to-duration',
  templateUrl: './datetime-to-duration.component.html',
  styleUrls: ['./datetime-to-duration.component.css']
})
export class DatetimeToDurationComponent implements OnInit {
  // startTime: string;
  // durationHours: number = 0;
  // durationMinutes: number = 0;
  // durationSeconds: number = 0;
  // initialRemainingTime: number = 0;
  // endTime: string;
  // remainingTime: number = 0;
  // timerInterval: any;
  // timerStyle: string = 'green';
  // timerRunning: boolean = false;

  timers: Timer[] = [];
  linkedTimerIndex: number = null;


  constructor() { }

  ngOnInit(): void {
  }


  
  addTimer(): void {
    this.timers.push({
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

  
  linking(index, timer: Timer) {
    this.linkedTimerIndex = Number(index)
    // console.log(this.timers[index])
    timer.link = true;
  }

  unlinking(index, timer: Timer) {
    this.linkedTimerIndex = null
    timer.link = false;
  }

  deleteTimer(index: number) {
    if (confirm('Are you sure you want to delete this timer?')) {
      this.timers.splice(index, 1);
    }
  }


  startTimer(timers: Timer) {
    const start = new Date(timers.startTime).getTime();
    const durationMilliseconds = (timers.durationHours * 3600 + timers.durationMinutes * 60 + timers.durationSeconds) * 1000;
    const end = start + durationMilliseconds;
    timers.endTime = new Date(end).toISOString().slice(0, 16);
    if(timers.remainingTime === 0){
      timers.remainingTime = Math.floor(durationMilliseconds / 1000);
      timers.timerInterval = setInterval(() => {
        if (!timers.timerRunning) return;
        timers.remainingTime -= 1;
        if (timers.remainingTime <= 60) {
          timers.timerStyle = 'orange';
        }
        if (timers.remainingTime <= 30) {
          timers.timerStyle = 'red';
        }
        if (timers.remainingTime === 0) {
          console.log("00:00:00")
          this.startLinkedTimer(timers);
        }
      }, 1000);
      timers.timerRunning = true;
    }else{
      // this.remainingTime = Math.floor(durationMilliseconds / 1000);
      timers.timerInterval = setInterval(() => {
        if (!timers.timerRunning) return;
        timers.remainingTime -= 1;
        if (timers.remainingTime <= 60) {
          timers.timerStyle = 'orange';
        }
        if (timers.remainingTime <= 30) {
          timers.timerStyle = 'red';
        }
        if (timers.remainingTime === 0) {
          console.log("00:00:00")
          this.startLinkedTimer(timers);
        }
      }, 1000);
      timers.timerRunning = true;
    }

  }


  scheduleTimer(timers: Timer): void {
    if (!timers.startTime) {
      return;
    }
    const startTime22 = new Date(timers.startTime).getTime();
    const currentTime = new Date().getTime();
    const delay = Math.max(0, startTime22 - currentTime); // Ensure delay is not negative
    setTimeout(() => {
      this.startTimer(timers);
    }, delay);
  }


  
  startLinkedTimer(timer: Timer): void {
    console.log("Start Linked Timer")
    // if (this.linkedTimerIndex !== null && this.timers.length > 0 && this.linkedTimerIndex < this.timers.length - 1) {
    if (this.linkedTimerIndex !== null) {
      console.log("Start Linked Timer Inside Loop")
      console.log(this.linkedTimerIndex)
      const linkedTimer = this.timers[this.linkedTimerIndex];
      this.startTimer(linkedTimer);
    }
  }


  pauseTimer(timers :Timer) {
    if (timers.timerRunning) {
      clearInterval(timers.timerInterval);
      timers.timerRunning = false;
      timers.initialRemainingTime = timers.remainingTime;
    }
  }

  
  resumeTimer(timers: Timer) {
    if (!timers.timerRunning && timers.initialRemainingTime !== 0) {
      timers.remainingTime = timers.initialRemainingTime;
      this.startTimer(timers);
    }
  }
  
  resetTimer(timers :Timer) {
    clearInterval(timers.timerInterval);
    timers.remainingTime = 0;
    timers.remainingTime = 0;
    timers.timerStyle = 'green';
    // this.timerRunning = false;
    // this.isBlinking = false;
    timers.durationHours =0;
    timers.durationMinutes=0;
    timers.durationSeconds=0;
  }
  

  formatTime(seconds: number): string {
    if (seconds >= 0) {
      const hours: number = Math.floor(seconds / 3600);
      const minutes: number = Math.floor((seconds % 3600) / 60);
      const secs: number = seconds % 60;
      return `${this.padNumber(hours)}:${this.padNumber(minutes)}:${this.padNumber(secs)}`;
    }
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


  padNumber(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }

}

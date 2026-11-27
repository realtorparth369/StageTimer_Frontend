import { Component, OnInit } from '@angular/core';

interface Timer {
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

@Component({
  selector: 'app-dynamic-timezone-timer',
  templateUrl: './dynamic-timezone-timer.component.html',
  styleUrls: ['./dynamic-timezone-timer.component.css']
})
export class DynamicTimezoneTimerComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


  timers: Timer[] = [];
  linkedTimerIndex: number = null;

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



  deleteTimer(index: number) {
    if (confirm('Are you sure you want to delete this timer?')) {
      this.timers.splice(index, 1);
    }
  }

  StartTimer(timer: Timer): void {
    if (!timer.startDateTime || !timer.endDateTime) {
      return;
    }
    // this.calculateTimeDifference(timer);
    timer.timerInterval = setInterval(() => {
      console.log("in")
      this.calculateTimeDifference(timer);
    }, 1000);
  }

  
  scheduleTimer(timer:Timer): void {
    if (!timer.startDateTime || !timer.endDateTime) {
      return;
    }
    const startTime = new Date(timer.startDateTime).getTime();
    const currentTime = new Date().getTime();
    const delay = Math.max(0, startTime - currentTime); // Ensure delay is not negative
    setTimeout(() => {
      this.StartTimer(timer);
    }, delay);
  }

  pauseTimer(timer: Timer): void {
    clearInterval(timer.timerInterval);
    timer.timerInterval = null;
    timer.paused = true;
    const currentTime = new Date().getTime();
    const endTime = new Date(timer.endDateTime).getTime();
    timer.remainingTimeOnPause = endTime - currentTime;
  }

  resumeTimer(timer: Timer): void {
    if (timer.paused && timer.remainingTimeOnPause > 0) {
      const endTime = new Date(timer.endDateTime).getTime();
      const currentTime = new Date().getTime();
      const remainingTime = timer.remainingTimeOnPause;
      const startTime = endTime - remainingTime;
      timer.startDateTime = new Date(startTime).toISOString().slice(0, -1);
      this.StartTimer(timer);
      timer.paused = false;
    }
  }


  resetTimer(timer: Timer): void {
    clearInterval(timer.timerInterval);
    timer.timerInterval = null;
    timer.startDateTime = null;
    timer.endDateTime = null;
    timer.timeRemaining = null;
    timer.paused = false;
    timer.remainingTimeOnPause = 0;
  }


  startLinkedTimer(timer: Timer): void {
    console.log("Start Linked Timer")
    // if (this.linkedTimerIndex !== null && this.timers.length > 0 && this.linkedTimerIndex < this.timers.length - 1) {
    if (this.linkedTimerIndex !== null) {
      console.log("Start Linked Timer Inside Loop")
      console.log(this.linkedTimerIndex)
      const linkedTimer = this.timers[this.linkedTimerIndex];
      this.StartTimer(linkedTimer);
    }
  }



  calculateTimeDifference(timer: Timer): void {
    const endTime = new Date(timer.endDateTime).getTime();
    const currentTime = new Date().getTime();
    const remainingMilliseconds = endTime - currentTime;

    var remainingSeconds = Math.floor(remainingMilliseconds / 1000);
    // const hours = Math.floor(remainingSeconds / 3600);
    // const minutes = Math.floor((remainingSeconds % 3600) / 60);
    // const seconds = remainingSeconds % 60;

    if (remainingSeconds <= 10) {
      timer.isBlinking = true;
    } else {
      timer.isBlinking = false;
    }
    if (remainingSeconds <= 30) {
      timer.color = 'red';

    } else if (remainingSeconds <= 60) {
      timer.color = 'orange';
    }
    if (remainingSeconds === 0) { // If timer is complete
      this.startLinkedTimer(timer); // Start the linked timer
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
      timer.timeRemaining = `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(secs)}`;
      // return `${this.padNumber(hours)}:${this.padNumber(minutes)}:${this.padNumber(secs)}`;
    }
    if (remainingSeconds < 0) {

      if (this.linkedTimerIndex === null) {
        const isNegative = remainingSeconds < 0;
        remainingSeconds = Math.abs(remainingSeconds);
        const hours: number = Math.floor(remainingSeconds / 3600);
        const mins: number = Math.floor((remainingSeconds % 3600) / 60);
        const secs: number = remainingSeconds % 60;
        const formattedHours = hours < 10 ? `0${hours}` : hours;
        const formattedMins = mins < 10 ? `0${mins}` : mins;
        const formattedSecs = secs < 10 ? `0${secs}` : secs;
        if (isNegative) {
          timer.timeRemaining = `-${formattedHours}:${formattedMins}:${formattedSecs}`;
        } else {
          timer.timeRemaining = `${formattedHours}:${formattedMins}:${formattedSecs}`;
        }
        // return isNegative ? `-${formattedHours}:${formattedMins}:${formattedSecs}` : `${formattedHours}:${formattedMins}:${formattedSecs}`;
      }else{
        timer.hide = "none";
      }
    }
  }

  pad(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }
}

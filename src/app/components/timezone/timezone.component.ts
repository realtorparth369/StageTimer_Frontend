import { Component, OnInit, OnChanges, SimpleChanges  } from '@angular/core';
import * as moment from 'moment';

@Component({
  selector: 'app-timezone',
  templateUrl: './timezone.component.html',
  styleUrls: ['./timezone.component.css']
})
export class TimezoneComponent implements OnInit {


  // startTime: Date = new Date();
  // endTime: Date = new Date();
  // currentDate: Date = new Date();
  // remainingTime: number = 0;
  // timerInterval: any;
  // color: string = 'green'; 
  // timerRunning: boolean = false; 

  startDateTime: string;
  endDateTime: string;
  timeRemaining: string;
  timerInterval: any;
  paused: boolean = false;
  remainingTimeOnPause: number = 0;

  color: string = 'green'; 
  isBlinking: boolean = false;
  constructor() { }



  ngOnInit(): void {
    // this.startTime.setHours(7, 7, 0);
    // this.endTime.setHours(7, 8, 0);
    // this.calculateRemainingTime();
  }


  manualStartTimer(): void {
    if (!this.startDateTime || !this.endDateTime) {
      return;
    }
    this.calculateTimeDifference();
    this.timerInterval = setInterval(() => {
      this.calculateTimeDifference();
    }, 1000);
  }

  scheduleTimer(): void {
    if (!this.startDateTime || !this.endDateTime) {
      return;
    }
    const startTime = new Date(this.startDateTime).getTime();
    const currentTime = new Date().getTime();
    const delay = Math.max(0, startTime - currentTime); // Ensure delay is not negative
    setTimeout(() => {
      this.manualStartTimer();
    }, delay);
  }
  

  pauseTimer(): void {
    clearInterval(this.timerInterval);
    this.timerInterval = null;
    this.paused = true;
    const currentTime = new Date().getTime();
    const endTime = new Date(this.endDateTime).getTime();
    this.remainingTimeOnPause = endTime - currentTime;
  }

  resumeTimer(): void {
    if (this.paused && this.remainingTimeOnPause > 0) {
      const endTime = new Date(this.endDateTime).getTime();
      const currentTime = new Date().getTime();
      const remainingTime = this.remainingTimeOnPause;
      const startTime = endTime - remainingTime;
      this.startDateTime = new Date(startTime).toISOString().slice(0, -1);
      this.manualStartTimer();
      this.paused = false;
    }
  }

  resetTimer(): void {
    clearInterval(this.timerInterval);
    this.timerInterval = null;
    this.startDateTime = null;
    this.endDateTime = null;
    this.timeRemaining = null;
    this.paused = false;
    this.remainingTimeOnPause = 0;
  }

 
  calculateTimeDifference(): void {
    const endTime = new Date(this.endDateTime).getTime();
    const currentTime = new Date().getTime();
    const remainingMilliseconds = endTime - currentTime;

    var remainingSeconds = Math.floor(remainingMilliseconds / 1000);
    // const hours = Math.floor(remainingSeconds / 3600);
    // const minutes = Math.floor((remainingSeconds % 3600) / 60);
    // const seconds = remainingSeconds % 60;

    if (remainingSeconds <= 10) {
      this.isBlinking = true;
    } else {
      this.isBlinking = false;
    }
    if (remainingSeconds <= 30) {
      this.color = 'red';
  
    } else if (remainingSeconds <= 60) {
      this.color = 'orange'; 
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
      this.timeRemaining = `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(secs)}`;
      // return `${this.padNumber(hours)}:${this.padNumber(minutes)}:${this.padNumber(secs)}`;
    }
    if (remainingSeconds < 0) {
      const isNegative = remainingSeconds < 0;
      remainingSeconds = Math.abs(remainingSeconds);
      const hours: number = Math.floor(remainingSeconds / 3600);
      const mins: number = Math.floor((remainingSeconds % 3600) / 60);
      const secs: number = remainingSeconds % 60;
      const formattedHours = hours < 10 ? `0${hours}` : hours;
      const formattedMins = mins < 10 ? `0${mins}` : mins;
      const formattedSecs = secs < 10 ? `0${secs}` : secs;
      if(isNegative){
        this.timeRemaining = `-${formattedHours}:${formattedMins}:${formattedSecs}`;
      }else{
        this.timeRemaining = `${formattedHours}:${formattedMins}:${formattedSecs}`;
      }
      // return isNegative ? `-${formattedHours}:${formattedMins}:${formattedSecs}` : `${formattedHours}:${formattedMins}:${formattedSecs}`;
    }
  }




  pad(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }

  

  // startTimer() {
  //   if (!this.timerRunning) {
  //     this.timerInterval = setInterval(() => {
  //       if (!this.timerRunning) return;
  //       this.calculateRemainingTime();
  //       if (this.remainingTime <= 0) {
  //         clearInterval(this.timerInterval);
  //         this.timerRunning = false;
  //       }
  //     }, 1000);
  //     this.timerRunning = true;
  //   }
  // }

  // pauseTimer() {
  //   if (this.timerRunning) {
  //     clearInterval(this.timerInterval);
  //     this.timerRunning = false;
  //   }
  // }

  // resetTimer() {
  //   clearInterval(this.timerInterval);
  //   this.timerRunning = false;
  //   this.startTime = new Date();
  //   this.endTime = new Date();
  //   this.currentDate = new Date();
  //   this.calculateRemainingTime();
  // }

  // calculateRemainingTime() {
  //   const currentTime = new Date(this.currentDate);
  //   const startDate = new Date(currentTime);
  //   startDate.setHours(this.startTime.getHours(), this.startTime.getMinutes(), this.startTime.getSeconds(), 0);
  //   const endDate = new Date(currentTime);
  //   endDate.setHours(this.endTime.getHours(), this.endTime.getMinutes(), this.endTime.getSeconds(), 0);
  //   if (currentTime < startDate) {
  //     this.remainingTime = Math.floor((startDate.getTime() - currentTime.getTime()) / 1000);
  //     this.color = 'green';
  //   } else if (currentTime > endDate) {
  //     this.remainingTime = 0;
  //     this.color = 'red';
  //   } else {
  //     this.remainingTime = Math.floor((endDate.getTime() - currentTime.getTime()) / 1000);
  //     this.color = 'green';
  //   }
  // }

  // formatTime(seconds: number): string {
  //   const hours: number = Math.floor(seconds / 3600);
  //   const mins: number = Math.floor((seconds % 3600) / 60);
  //   const secs: number = seconds % 60;
  //   return `${hours}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  // }

}

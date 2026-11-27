import { Component, OnInit } from '@angular/core';

interface Timer {
  startDateTime: string;
  endDateTime: string;
  timeRemaining: string;
  timerInterval: any;
  paused: boolean;
  remainingTimeOnPause: number;
}

@Component({
  selector: 'app-for-check-only',
  templateUrl: './for-check-only.component.html',
  styleUrls: ['./for-check-only.component.css']
})
export class ForCheckOnlyComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }


//  timers: Timer[] = [];

//   addTimer(): void {
//     this.timers.push({
//       startDateTime: null,
//       endDateTime: null,
//       timeRemaining: null,
//       timerInterval: null,
//       paused: false,
//       remainingTimeOnPause: 0
//     });
//   }

//   manualStartTimer(index: number): void {
//     const timer = this.timers[index];
//     if (!timer.startDateTime || !timer.endDateTime) {
//       return;
//     }
//     this.calculateTimeDifference(timer);
//     timer.timerInterval = setInterval(() => {
//       this.calculateTimeDifference(timer);
//     }, 1000);
//   }

//   scheduleTimer(index: number): void {
//     const timer = this.timers[index];
//     if (!timer.startDateTime || !timer.endDateTime) {
//       return;
//     }
//     this.manualStartTimer(index);
//   }

//   pauseTimer(index: number): void {
//     const timer = this.timers[index];
//     clearInterval(timer.timerInterval);
//     timer.timerInterval = null;
//     timer.paused = true;
//     const currentTime = new Date().getTime();
//     const endTime = new Date(timer.endDateTime).getTime();
//     timer.remainingTimeOnPause = endTime - currentTime;
//   }

//   resumeTimer(index: number): void {
//     const timer = this.timers[index];
//     if (timer.paused && timer.remainingTimeOnPause > 0) {
//       const endTime = new Date(timer.endDateTime).getTime();
//       const currentTime = new Date().getTime();
//       const remainingTime = timer.remainingTimeOnPause;
//       const startTime = endTime - remainingTime;
//       timer.startDateTime = new Date(startTime).toISOString().slice(0, -1);
//       this.manualStartTimer(index);
//       timer.paused = false;
//     }
//   }

//   resetTimer(index: number): void {
//     const timer = this.timers[index];
//     clearInterval(timer.timerInterval);
//     timer.timerInterval = null;
//     timer.startDateTime = null;
//     timer.endDateTime = null;
//     timer.timeRemaining = null;
//     timer.paused = false;
//     timer.remainingTimeOnPause = 0;
//   }

//   calculateTimeDifference(timer: Timer): void {
//     const endTime = new Date(timer.endDateTime).getTime();
//     const currentTime = new Date().getTime();
//     const remainingMilliseconds = endTime - currentTime;

//     const remainingSeconds = Math.floor(remainingMilliseconds / 1000);
//     const hours = Math.floor(remainingSeconds / 3600);
//     const minutes = Math.floor((remainingSeconds % 3600) / 60);
//     const seconds = remainingSeconds % 60;

//     if (remainingMilliseconds <= 0) {
//       timer.timeRemaining = `-${this.pad(Math.abs(hours))}:${this.pad(Math.abs(minutes))}:${this.pad(Math.abs(seconds))}`;
//     } else {
//       timer.timeRemaining = `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
//     }
//   }

//   pad(value: number): string {
//     return value < 10 ? '0' + value : value.toString();
//   }





timers: Timer[] = [];
linkedTimerIndex: number = 1;

addTimer(): void {
  this.timers.push({
    startDateTime: null,
    endDateTime: null,
    timeRemaining: null,
    timerInterval: null,
    paused: false,
    remainingTimeOnPause: 0
  });
}

manualStartTimer2(timer: Timer): void {
  if (!timer.startDateTime || !timer.endDateTime) {
    return;
  }
  const startTime = new Date(timer.startDateTime).getTime();
  const currentTime = new Date().getTime();
  if (currentTime >= startTime) {
    this.startTimer(timer);
  } else {
    const delay = startTime - currentTime;
    setTimeout(() => {
      this.startTimer(timer);
    }, delay);
  }
}

manualStartTimer(timer: Timer): void {
  if (!timer.startDateTime || !timer.endDateTime) {
    return;
  }
  this.calculateTimeDifference(timer);
  timer.timerInterval = setInterval(() => {
    this.calculateTimeDifference(timer);
  }, 1000);
  this.startTimer(timer);
}

// scheduleTimer2(timer: Timer): void {
//   if (!timer.startDateTime || !timer.endDateTime) {
//     return;
//   }
//   this.manualStartTimer(timer);
// }
scheduleTimer(timer: Timer): void {
  if (!timer.startDateTime || !timer.endDateTime) {
    return;
  }
  const startTime = new Date(timer.startDateTime).getTime();
  const currentTime = new Date().getTime();
  const delay = Math.max(0, startTime - currentTime); // Ensure delay is not negative
  setTimeout(() => {
    this.manualStartTimer(timer);
  }, delay);
}


startTimer(timer: Timer): void {
  this.calculateTimeDifference(timer);
  timer.timerInterval = setInterval(() => {
    this.calculateTimeDifference(timer);
    if (timer.timeRemaining === '00:00:00') { // If timer is complete
      this.startLinkedTimer(); // Start the linked timer
    }
  }, 1000);
}

startLinkedTimer(): void {
  if (this.linkedTimerIndex !== null && this.linkedTimerIndex < this.timers.length - 1) {
    this.manualStartTimer(this.timers[this.linkedTimerIndex + 1]);
  }
}

pauseTimer(timer: Timer): void {
  clearInterval(timer.timerInterval);
  timer.timerInterval = null;
  timer.paused = true;
  const currentTime = new Date().getTime();
  const endTime = new Date(timer.endDateTime).getTime();
  timer.remainingTimeOnPause = endTime - currentTime;
}
// pauseTimer(): void {
//   clearInterval(this.timerInterval);
//   this.timerInterval = null;
//   this.paused = true;
//   const currentTime = new Date().getTime();
//   const endTime = new Date(this.endDateTime).getTime();
//   this.remainingTimeOnPause = endTime - currentTime;
// }

resumeTimer(timer: Timer): void {
  if (timer.paused && timer.remainingTimeOnPause > 0) {
    const endTime = new Date(timer.endDateTime).getTime();
    const currentTime = new Date().getTime();
    const remainingTime = timer.remainingTimeOnPause;
    const startTime = endTime - remainingTime;
    timer.startDateTime = new Date(startTime).toISOString().slice(0, -1);
    this.manualStartTimer(timer);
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

calculateTimeDifference(timer: Timer): void {
  const endTime = new Date(timer.endDateTime).getTime();
  const currentTime = new Date().getTime();
  const remainingMilliseconds = endTime - currentTime;

  const remainingSeconds = Math.floor(remainingMilliseconds / 1000);
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  if (remainingMilliseconds <= 0) {
    timer.timeRemaining = `00:00:00`;
  } else {
    timer.timeRemaining = `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
  }
}

pad(value: number): string {
  return value < 10 ? '0' + value : value.toString();
}

// getTotalDurationText(timer: Timer): string {
//   if (!timer || !timer.endDateTime || !timer.startDateTime) {
//     return '';
//   }
  
//   const endTime = new Date(timer.endDateTime).getTime();
//   const startTime = new Date(timer.startDateTime).getTime();
//   const totalTimeMilliseconds = Math.max(0, endTime - startTime);
  
//   const totalTimeSeconds = Math.floor(totalTimeMilliseconds / 1000);
//   const hours = Math.floor(totalTimeSeconds / 3600);
//   const minutes = Math.floor((totalTimeSeconds % 3600) / 60);
//   const seconds = totalTimeSeconds % 60;
  
//   return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
// }


// getRemainingPercentage(timer: Timer): number {
//   if (!timer || !timer.endDateTime) {
//     return 100;
//   }
  
//   const endTime = new Date(timer.endDateTime).getTime();
//   const startTime = new Date(timer.startDateTime).getTime();
//   const totalTime = endTime - startTime;
  
//   let remainingTime = endTime - new Date().getTime();
//   remainingTime = Math.max(0, remainingTime); // Ensure remainingTime is not negative
  
//   const percentage = (totalTime - remainingTime) / totalTime * 100;
  
//   return percentage > 100 ? 100 : percentage; // Ensure percentage doesn't exceed 100
// }



// getDurationText(timer: Timer): string {
//   if (!timer || !timer.endDateTime) {
//     return '';
//   }
  
//   const endTime = new Date(timer.endDateTime).getTime();
//   const currentTime = new Date().getTime();
//   const remainingMilliseconds = Math.max(0, endTime - currentTime);
  
//   const remainingSeconds = Math.floor(remainingMilliseconds / 1000);
//   const hours = Math.floor(remainingSeconds / 3600);
//   const minutes = Math.floor((remainingSeconds % 3600) / 60);
//   const seconds = remainingSeconds % 60;
  
//   return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
// }


}

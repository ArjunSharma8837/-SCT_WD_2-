 let startTime = 0;
    let elapsedTime = 0;
    let timerInterval;
    let running = false;

    const display = document.getElementById("display");
    const lapsContainer = document.getElementById("laps");

    function updateTime() {
      const currentTime = Date.now() - startTime + elapsedTime;
      display.textContent = formatTime(currentTime);
    }

    function formatTime(ms) {
      let milliseconds = ms % 1000;
      let seconds = Math.floor((ms / 1000) % 60);
      let minutes = Math.floor((ms / (1000 * 60)) % 60);
      let hours = Math.floor(ms / (1000 * 60 * 60));

      return (
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}.` +
        `${String(milliseconds).padStart(3, '0')}`
      );
    }

    function startStopwatch() {
      if (!running) {
        startTime = Date.now();
        timerInterval = setInterval(updateTime, 10);
        running = true;
      }
    }

    function pauseStopwatch() {
      if (running) {
        clearInterval(timerInterval);
        elapsedTime += Date.now() - startTime;
        running = false;
      }
    }

    function resetStopwatch() {
      clearInterval(timerInterval);
      elapsedTime = 0;
      running = false;
      display.textContent = "00:00:00.000";
      lapsContainer.innerHTML = '';
    }

    function recordLap() {
      if (!running && elapsedTime === 0) return;
      const lapTime = running ? Date.now() - startTime + elapsedTime : elapsedTime;
      const lap = document.createElement('p');
      lap.textContent = `Lap ${lapsContainer.childElementCount + 1}: ${formatTime(lapTime)}`;
      lapsContainer.prepend(lap);
    }
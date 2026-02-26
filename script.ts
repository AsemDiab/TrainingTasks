function debounce(callback, wait) {
  let timeoutId;
  let lastArgs;
  let lastThis;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback.apply(lastThis, lastArgs);
      timeoutId = null;
    }, wait);
  }

  debounced.cancel = function () {
    clearTimeout(timeoutId);
    timeoutId = null;
  };

  debounced.flush = function () {
    if (timeoutId) {
      callback.apply(lastThis, lastArgs);
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return debounced;
}

function throttle(fn, delay) {
  let isThr = false;

  return function (...args) {
    if (!isThr) {
      fn.apply(this, args);
      isThr = true;

      setTimeout(() => {
        isThr = false;
      }, delay);
    }
  };
}

const callback = (msg: string) => {
  console.log("message:", msg);
};

var caller = debounce(callback, 1000);
caller("hello");
caller("hello");
caller.cancel();
console.log("Canaled");
caller("bye");
caller.flush();
console.log("flushed");

const click = throttle(() => {
  console.log("clicking");
}, 2000);

click();
click();
setTimeout(() => click(), 500);
setTimeout(() => click(), 1000);
setTimeout(() => click(), 1500);

setTimeout(() => click(), 3000);

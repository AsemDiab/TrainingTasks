function debounce(callback, wait) {
    var timeoutId;
    var lastArgs;
    var lastThis;
    function debounced() {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        lastArgs = args;
        lastThis = this;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(function () {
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
    var isThr = false;
    return function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        if (!isThr) {
            fn.apply(this, args);
            isThr = true;
            setTimeout(function () {
                isThr = false;
            }, delay);
        }
    };
}
var callback = function (msg) {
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
var click = throttle(function () {
    console.log("clicking");
}, 2000);
click();
click();
setTimeout(function () { return click(); }, 500);
setTimeout(function () { return click(); }, 1000);
setTimeout(function () { return click(); }, 1500);
setTimeout(function () { return click(); }, 3000);

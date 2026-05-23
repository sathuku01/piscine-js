function debounce(func, wait = 0) {
    let timer = null;

    return (...args) => {
        clearTimeout(timer);

        timer = setTimeout(() => {
            func(...args);
        }, wait);
    };
}

function opDebounce(func, wait = 0, options = {}) {
    let timer = null;

    return (...args) => {
        const callNow = options.leading && !timer;

        clearTimeout(timer);

        timer = setTimeout(() => {
            timer = null;

            // trailing execution
            if (!options.leading || options.trailing) {
                func(...args);
            }
        }, wait);

        // leading execution
        if (callNow) {
            func(...args);
        }
    };
}
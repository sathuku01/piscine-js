function round(n) {
  let sign = 1;
  if (n < 0) {
    sign = -1;
    n = -n;
  }

  let interger = 0;
  while (n > 1) {
    n--;
    interger++;
  }

  if (n >= 0.5) {
    interger++;
  }

  return interger * sign;
}

function ceil(x) {
    let i = 0;
    if (x >= 0) {
        for (; i < x;) {
            i++
        }
        if (i === x) return i--
        return i
    }
    if (x < 0) {
        i = 0
        for (; i > x;) {
            i--
        }
        if (i === x) return i
        if (i + 1 === 0) return -0
        return i + 1
    }
}
function floor(n) {
  let sign = 1;

  if (n < 0) {
    sign = -1;
    n = -n;
  }

  let interger = 0;

  while (n >= 1) {
    n--;
    interger++;
  }

  if (sign > 0) {
    return interger;
  } else {
    if (n > 0) {
      return -(interger + 1);
    } else {
      return -interger;
    }
  }
}

function trunc(n) {
  let sign = 1;

  if (n < 0) {
    sign = -1;
    n = -n;
  }

  let interger = 0;

  while (n >= 1) {
    n--;
    interger++;
  }

  return interger * sign
}

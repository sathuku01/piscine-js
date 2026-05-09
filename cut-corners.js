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

function ceil(n) {
  let interger = 0;
  let temp = n;

  if (n < 0) {
    while (temp < 0) {
      temp++;
      interger--;
    }
    if (temp === 0) {
      return interger;
    }
    return interger + 1;
  }

  while (temp >= 1) {
    temp--;
    interger++;
  }

  if (temp > 0) {
    return interger + 1;
  }

  return interger;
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

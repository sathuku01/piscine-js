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

  if (n >= 0) {
    while (n >= 1) {
      n--;
      interger++;
    }

    return interger + (n > 0 ? 1 : 0);
  }

  while (n < 0) {
    n++;
    interger--;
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

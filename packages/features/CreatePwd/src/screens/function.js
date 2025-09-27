export const validatePwdSpecialChar = (password) => {
  var re = /[~!@#$%^&*_\-+=`|(){}\[\]\\:;"'<>,.?\/]/;

  if (re.test(password)) {
    return true;
  } else {
    return false;
  }
};

export const validatePwdSame = (password, confirmPwd) => {
  //if (password.length > 0) {

  if (password === confirmPwd) {
    return true;
  } else {
    return false;
  }
  //}
};

export const validatePwdLength = (password) => {
  if (password.length >= 8) {
    return true;
  } else {
    return false;
  }
};

export const validatePwdUppercase = (password) => {
  var re = /[A-Z]/;

  if (re.test(password)) {
    return true;
  } else {
    return false;
  }
};

export const validatePwdLowercase = (password) => {
  var re = /[a-z]/;

  if (re.test(password)) {
    return true;
  } else {
    return false;
  }
};

export const validatePwdNumber = (password) => {
  var re = /[0-9]/;

  if (re.test(password)) {
    return true;
  } else {
    return false;
  }
};

export const validatePwdNumberOrSpecialChar = (password) => {
  if (validatePwdNumber(password) || validatePwdSpecialChar(password)) {
    return true;
  } else {
    return false;
  }
};

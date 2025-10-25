export const initialCookieState = {
  access: '',
  refresh: '',
};
type ICredentialsState = typeof initialCookieState;

export const updateCookie = (data: ICredentialsState) => {
  try {
    for(const key in data) {
      document.cookie = `${key}=${data[key as keyof ICredentialsState]}`;
    }
  } catch (e) {
    console.log(e);
  }
};

export const clearCookie = () => updateCookie(initialCookieState);

export const getCookie = (): ICredentialsState => {
  const splittedCoockie = document.cookie.split('; ');
  const objCookie = {...initialCookieState};

  for(const i in splittedCoockie) {
    const cur = splittedCoockie[i].split('=');
    objCookie[cur[0] as keyof ICredentialsState] = cur[1];
  }

  return objCookie;
};

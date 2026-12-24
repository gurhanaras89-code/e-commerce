import { SET_LANGUAGE, SET_ROLES, SET_THEME, SET_USER } from "../actionTypes";
import apiClient, { clearAuthorizationToken, setAuthorizationToken } from "../../services/apiClient";

export const setUser = (user) => ({ type: SET_USER, payload: user });
export const setRoles = (roles) => ({ type: SET_ROLES, payload: roles });
export const setTheme = (theme) => ({ type: SET_THEME, payload: theme });
export const setLanguage = (language) => ({ type: SET_LANGUAGE, payload: language });

export const logout = () => (dispatch) => {
  localStorage.removeItem("token");
  clearAuthorizationToken();
  dispatch(setUser({}));
};

let rolesRequest = null;

const getResponseToken = (data) => data?.token || data?.data?.token;
const getResponseUser = (data) => data?.user || data?.data?.user || data?.data || data;

// The request runs only when a page actually needs roles and the store is empty.
export const fetchRoles = () => (dispatch, getState) => {
  const { roles } = getState().client;
  if (roles.length) return Promise.resolve(roles);
  if (rolesRequest) return rolesRequest;

  rolesRequest = apiClient.get("/roles")
    .then(({ data }) => {
      const fetchedRoles = Array.isArray(data) ? data : data.roles || [];
      dispatch(setRoles(fetchedRoles));
      return fetchedRoles;
    })
    .finally(() => { rolesRequest = null; });

  return rolesRequest;
};

export const login = ({ credentials, rememberMe }) => async (dispatch) => {
  const { data } = await apiClient.post("/login", credentials);
  const token = getResponseToken(data);
  if (!token) throw new Error("Login response did not include a token.");

  setAuthorizationToken(token);
  if (rememberMe) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
  dispatch(setUser(getResponseUser(data)));
  return data;
};

export const verifyToken = () => async (dispatch) => {
  const token = localStorage.getItem("token");
  if (!token) {
    clearAuthorizationToken();
    dispatch(setUser({}));
    return null;
  }

  setAuthorizationToken(token);
  try {
    const { data } = await apiClient.get("/verify");
    const user = getResponseUser(data);
    if (data?.authorized === false || data?.isAuthorized === false || !user?.email) {
      localStorage.removeItem("token");
      clearAuthorizationToken();
      dispatch(setUser({}));
      return null;
    }

    const renewedToken = getResponseToken(data) || token;
    localStorage.setItem("token", renewedToken);
    setAuthorizationToken(renewedToken);
    dispatch(setUser(user));
    return data;
  } catch (error) {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem("token");
      clearAuthorizationToken();
      dispatch(setUser({}));
      return null;
    }
    throw error;
  }
};

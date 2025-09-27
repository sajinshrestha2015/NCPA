import { authAction } from './action';

export const AuthReducer = (state, action) => {
    switch (action.type) {
        case authAction.GENERATETOKEN.REQUEST:
            return {
                ...state,
                isLoggingIn: true,
                errorMsg: '',
            };
        case authAction.GENERATETOKEN.SUCCESS: {
            return {
                ...state,
                errorMsg: '',
                token: action?.params?.token
            };
        }
        case authAction.GENERATETOKEN.FAIL: {
            return {
                ...state,
                errorMsg: '',
            };
        }
        default:
            return state;
    }
};

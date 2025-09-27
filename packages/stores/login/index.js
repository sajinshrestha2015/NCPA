import { useReducerContext } from '../../utils/useReducer';
import {
    generateToken,
    validateToken
} from './action';
import { AuthReducer } from './reducer';

export const STORE_NAME = 'Login';

// eslint-disable-next-line react-hooks/rules-of-hooks
export const { Context, Provider } = useReducerContext({
    reducer: AuthReducer,
    actions: {
        generateToken,
        validateToken
    },
    initialState: {
        token: '',
    },
    displayName: STORE_NAME,
});
import React from 'react';
import { Context, Provider } from './otp';
const Providers = ({ children }) => {
    return (
        <Provider>{children}</Provider>
    );
};

export {Providers, Context};
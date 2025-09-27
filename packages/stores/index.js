import React from 'react';
import { Context, Provider } from './login';
const Providers = ({ children }) => {
    return (
        <Provider>{children}</Provider>
    );
};

export {Providers, Context};
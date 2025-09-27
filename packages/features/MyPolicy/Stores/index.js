import React from 'react';
import { Context, Provider } from './policy';
const Providers = ({ children }) => {
    return (
        <Provider>{children}</Provider>
    );
};

export {Providers, Context};
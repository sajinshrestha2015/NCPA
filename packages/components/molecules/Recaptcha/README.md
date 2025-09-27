# Recaptcha

Implemented reCAPTCHA based on Google reCAPTCHA Enterprise<br />

## Installation

```
yarn install @metlife-one/recaptcha
```

## Usage

```
import {Recaptcha} from "@metlife-one/recaptcha"
          <Recaptcha
            onVerify={(token) => setToken(token)}
          />
```

### Props Information

| Prop name | Datatype | Description                                                                                                                              | Sample Data                |
| --------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| onVerify  | function | Callback function to be excuted upon successfully validate reCAPTCHA. Receive token as parameters to be sent to backend for verification | (token) => setToken(token) |

Breifing

> To facilitate the developers working for Metlife in react-native certain standards, guidlines and packages has to be set to provide developers with ready to use functions to help reduce repitition. And by also following with guidlines and standards we can help our code to be maintainable by any of our developer with a simple breifing/understanding

Introduction

> AllReducers, AllActions and AllApi are individual functions/methods that helps to dispatch a types to the reducer, get all data from the Endpoint etc which is provided by the developer in the paramters making responses of API directly available within the screen/component

Installation

> Add the packages as dependencies into the metlife project

```
"dependencies": {
    "@metlife-apac/react-reducers": "1.0.0",
    "@metlife-apac/react-context-actions": "1.0.0",
    "@metlife-apac/react-api": "1.0.0",
    ...
},
```

Usage

> Concept Diagram for using AllActions, AllReducers and AllApis
> ![Usage Diagram](./img/diagram-usage.png)

References

AllActions(dispatch, allOptions);

dispatch

> a function that is provided by the state management that helps to dispatch a type
> allOptions

```
{
    payload,
    options: {
        baseUrl: 'https://baseurl.com',
        method: 'post',
        endPoint: 'v1/login,
        types: myTypes.PROFILE,
        bearerToken: false,
        onSuccess: res => {
            __DEV__ && console.log('onSuccess ' + endPoint, res);
        },
        onFailure: res => {
            __DEV__ && console.log('onFailure ' + endPoint, res);
        }
    },
}
```

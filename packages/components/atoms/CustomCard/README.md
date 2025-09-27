# Button

Implement custom input specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/customcard
```

## Usage

```
        <customcard
          placeHolder={t("login:Username")}
          value={username}
          setValue={setUsername}
          errMsg={'Error Message'}
          description={'test description'}
          secureTextEntry={true}
          disabled={false}
        />
```

### Props Information

| Prop name       | Datatype | Description                                                                         | Sample Data                                    |
| --------------- | -------- | ----------------------------------------------------------------------------------- | ---------------------------------------------- |
| placeHolder     | string   | text to display as placeholder                                                      | "placeholder"                                  |
| value           | getter   | accepting getter to current component, return value to the incoming getter          | username                                       |
| setValue        | setter   | accepting setter to current component, accepting input text value for the component | setUsername                                    |
| errMsg          | string   | text to display under input textbox as error message, text in red                   | "error"                                        |
| description     | string   | text to display under input textbox as description                                  | "description"                                  |
| secureTextEntry | bool     | to mask or unmask input                                                             | "\***\*\*\*\*\***"                             |
| disabled        | bool     | to disable or enable this component                                                 | greyed control and not accepting input if true |

[metlife ui standard]: https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/8963a7a3-4805-429b-a90f-4d2ad7906b51/specs/

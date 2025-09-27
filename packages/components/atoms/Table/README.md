# TABLE

Implemented Table specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/table
```

## Usage

```
  <Table
    value={value}
    tableMode="sideAlign"
   />
```

### Props Information

| Prop name     | Datatype | Description                                          | Sample Data                    |
| ------------- | -------- | ---------------------------------------------------- | ------------------------------ |
| value         | object   | value in the table                                   | [ {title: "Age", value: "22"}] |
| tableMode     | string   | table design defaul, stacking, sideAlign             | "stacking"                     |

[metlife ui standard]: https://xd.adobe.com/view/c1ed1bad-8206-4a98-8c20-88d611576ad1-94be/screen/078f5c3e-3b4f-4a48-9163-c4548c629e29/specs/

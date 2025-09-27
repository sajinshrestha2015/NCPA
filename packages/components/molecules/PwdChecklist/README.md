# DIALOGBOX

Implemented PWDChecklist specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
yarn install @metlife-one/pwdchecklist
```

## Usage

```
 const pwdchecks = useMemo(() => {
    return [
      {
        idx: "01",
        title: "Not be the same as your old password",
        fontColor: pwdMatched ? "#00ACA0" : "#333333",
        icon: pwdMatched ? tick : dot,
      },
      {
        idx: "02",
        title: "Include at least 8 characters",
        fontColor: pwdMatched ? "#00ACA0" : "#333333",
        icon: pwdMatched ? tick : dot,
      },
    ];
  }, [pwdMatched]);
   <PwdChecklist pwdchecks={pwdchecks} />
```

### Props Information

| Prop name | Datatype | Description                                | Sample Data                             |
| --------- | -------- | ------------------------------------------ | --------------------------------------- |
| pwdchecks | Object   | Data to display on PwdChecklist component  | obj :{}                                 |
| title     | string   | Title of the PwdChecklist                  | "Not be the same as your old password " |
| fontColor | string   | FontColor key to Modify PwdChecklist title | "#00ACA0"                               |
| icon      | Img      | Img of the PwdChecklist                    |                                         |

[metlife ui standard]: https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/545ccc7a-f780-4482-a23c-9a39345e6613/specs/

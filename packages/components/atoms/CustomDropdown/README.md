# DropDown

Implement custom dropdown specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-one/customdropdown
```

## Usage

```
        <CustomDropdown
          value={selectedItem}
          data={Dropdowndata}
          onSelect={onSelect}
        />
```
### Props Information
| Prop name | Datatype | Description | Sample Data |
|-----------|----------|-------------|-------------|
| value | string | value on dropdown selection  | "Item label 2" |
| data | string  | dropdown value | { cd: "ItemCode", desc: "value to display"}|
| onSelect | function | event handler when dropdown value is clicked, to get the selected value | () => functio() |
| label| string | placeholder to display | "test" |


[metlife ui standard]:https://xd.adobe.com/view/c1ed1bad-8206-4a98-8c20-88d611576ad1-94be/screen/ac0446ac-c938-4c32-9a95-411dbe811445/specs/



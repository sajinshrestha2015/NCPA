# Button

Implement link component specification according to MetLife Design.<br />
See [MetLife UI Standard] for specification.

## Installation

```
npm install @metlife-apac/link
```

## Usage

```
        <Link
          text={t("login:ForgotPassword")}
          onPress={onForgotPwdPress}
          type="EMAIL"
          icon={icon}
          iconPosition="left"
        />
```
### Props Information
| Prop name | Datatype | Description | Sample Data |
|-----------|----------|-------------|-------------|
| text | string | text to display | "Forget password" |
| onPress | function | function to call when component is pressed| onForgotPwdPress |
| type | string | type of link, can be normal or EMAIL (email address with underline) | "EMAIL" |
| icon | string | icon image to display next to the text | {icon} |
| iconPosition | string | position of the icon, LEFT or RIGHT | "RIGHT" |

[metlife ui standard]:https://xd.adobe.com/view/abb3aeaa-9726-48b6-bddb-3321dead0aed-fee0/screen/545ccc7a-f780-4482-a23c-9a39345e6613/
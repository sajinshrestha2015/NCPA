# Generic Accordian 

build based on AccordianList by Anitalama111 

## Usage
```
<Accordion title="Title Here string" show={'boolean'} customContainerStyle={} onToggle={func} {...props}>
{children} <--content here , props passed to <View> parent of Children-->
</Accordion>
```

### Props Information
| Prop name | Datatype | Description | Sample Data |
|-----------|----------|-------------|-------------|
| title | string | bold title for accordion | 'TITLE HERE' |
| show | boolean | truthy or falsey values to open | false |
| onToggle | function | toggle function to handle state values !showList state | (v)=>(!v)  |

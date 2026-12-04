# Flowchart Temperature Conversion

```mermaid
flowchart TD
    A([Start]) --> B[/"celsius = 100"/]
    B --> C["fahrenheit = (celsius * 9) / 5 + 32"]
    C --> D["kelvin = celsius + 273.15"]
    D --> E["reaumur = (celsius * 4) / 5"]
    E --> F[/"Print fahrenheit, kelvin, reaumur"/]
    F --> G([End])
```

# Simple Calculator API

Perform basic arithmetic operations.

## Endpoint

### GET `/calculate`

**Parameters:**
- `a` (required): First number
- `b` (required): Second number
- `operation` (required): add, subtract, multiply, or divide

**Example Request:**
```
http://localhost:3010/calculate?a=10&b=5&operation=add
```

**Example Response:**
```json
{
  "a": 10,
  "b": 5,
  "operation": "add",
  "result": 15
}
```

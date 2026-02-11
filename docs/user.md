# User API Spec

## Register User API

Endpoint: POST /api/users

Request Body :

````json
{
    "username": "pzn",
    "password": "rahasia",
    "name": "Adhli Aryatama"
}
```
Response Body Success :

```json {
    "data" {
        "username": "pzn",
        "name": "Adhli Aryatama"
    }
},
```

Response Body Error :

```json
{
    "error" : "Username already register"
}

## Login User API

Endpoint : POST /api/users/login
Request Body :
```json
{
    "username": "pzn",
    "password": "rahasia"
}
```

Response Body Success :
```json
{
    "data":{
        "token": "unique-token"
    }
}
```

Response Body Error :

```json
{
    "error": "username or password wrong"
}
```
## Update User API

Headers:
    - Authorization : token

Endpoint : PATCH /api/users/current

Requst Body :

```json
{
    "name": "Adhli Aryatama",//optional
    "password": "new password" //optional
}
```

Response Body Success :

```json
{
    "data": {
        "username": "pzn",
        "name": "Adhli Aryatama"
    }
}
```

Response Body Error :

```json
{
    "errors": "Name length max 100"
}

## Get User API

Headers:
    - Authorization : token

Enpoint : GET /api/users/current

Response Body Success:

```json
{
    "data": {
        "username": "pzn",
        "name": "Adhli Aryatama"
    }
}
```
Response Body Error :

```json
{
    "errors": "unauthorized"
}
```
## Logout User API

Headers:
    - Authorization : token

Endpoint: DELETE /api/users/logout

Response Body Success :

```json
{
    "data": "ok"
}
```
Response Body Error :

```json
{
    "errors": "unauthorize"
}
```
````

# Contact API Spec

## Create Contact API

Endpoint : POST /api/contacts

Headers :
-Authorization : token

Request Body :

```json
{
  "first_name": "adhli",
  "last_name": "aryatama",
  "email": "adhliaryatama9@gmail.com",
  "phone": "081398822667"
}
```

Response Body Success :

```json
{
  "id": 1,
  "first_name": "adhli",
  "last_name": "aryatama",
  "email": "adhliaryatama9@gmail.com",
  "phone": "081398822667"
}
```

Response Body Error :

```json
{
  "errors": "Email is not valid format"
}
```

## Update Contact API

Endpoint : PUT /api/contacts/:Id

Headers :
-Authorization : token

Request Body :

```json
{
  "first_name": "adhli",
  "last_name": "aryatama",
  "email": "adhliaryatama9@gmail.com",
  "phone": "081398822667"
}
```

Response Body Success :

```json
{
  "id": 1,
  "first_name": "adhli",
  "last_name": "aryatama",
  "email": "adhliaryatama9@gmail.com",
  "phone": "081398822667"
}
```

Response Body Error :

```json
{
  "errors": "Email is not valid format"
}
```

## Get Contact API

Endpoint : GET /api/contacts/:Id

Headers :
-Authorization : token

Response Body Success :

```json
{
  "id": 1,
  "first_name": "adhli",
  "last_name": "aryatama",
  "email": "adhliaryatama9@gmail.com",
  "phone": "081398822667"
}
```

Response Body Error :

```json
{
  "errors": "Email is not found"
}
```

## Search Contact API

Endpoint : GET /api/contacts/:Id

Headers :
-Authorization : token

Quary Params :

- name : Search by first_name or last_name, using like, optional
- email : Search by email using like, optional
- phone : Search by phone using like, optional
- page : number of page, default 1 - size : size per page, default 10

Response Body Success :

````json
{
    "data": [
        {
            "id": 1,
            "first_name": "adhli",
            "last_name": "aryatama",
            "email": "adhliaryatama9@gmail.com",
            "phone": "081398822667"
        },
        {
            "id": 2,
            "first_name": "adhli",
            "last_name": "aryatama",
            "email": "adhliaryatama9@gmail.com",
            "phone": "081398822667"
        }
    ],
    "pagging" : {
        "page" : 1,
        "total_page" : 3,
        "total_item" : 30
    }
}
Response Body Error :

## Remove Contact API

Endpoint : DELETE /api/contacts/:Id

Headers :
-Authorization : token

Response Body Success :

```json
{
  "data": "ok"
}
````

Response Body Error :

```json
{
  "errors": "Email is not found"
}
```
